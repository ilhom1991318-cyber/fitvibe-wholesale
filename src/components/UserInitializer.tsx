"use client";

import { useUser } from "@/context/user-context";
import { getAll, getWithoutPagination } from "@/lib/api/api";
import { User } from "@/types/user";
import { useEffect } from "react";
import { Address, CartItem, useSystem } from "@/context/system-context";
import axios from "axios";
import { WaitingProduct } from "@/types/waiting-products";
import { useSearchParams } from "next/navigation";
import { get } from "lodash";


export default function UserInitializer() {
  const { setUser, user } = useUser();
  const { setSystem, system } = useSystem();
  const searchParams = useSearchParams();
  const selectedShop = get(system, 'selectedShop')

  // Referral code ni URL dan o'qish va localStorage ga saqlash
  useEffect(() => {
    const refCodeFromUrl = searchParams.get('ref_code');
    if (refCodeFromUrl) {
      localStorage.setItem('referral_code', refCodeFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    // Check for _token in URL first
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('_token');

    let token = localStorage.getItem("token");

    // If _token exists in URL, use it and save to localStorage
    if (urlToken) {
      token = urlToken;
      localStorage.setItem("token", urlToken);
      localStorage.setItem("source", "telegram")
      window.location.href = '/'

      // Clean up URL by removing _token parameter
      // urlParams.delete('_token');
      // const newUrl = window.location.pathname + (urlParams.toString() ? `?${urlParams.toString()}` : '') + window.location.hash;
      // window.history.replaceState({}, '', newUrl);
    }

    if (!token) return;

    getWithoutPagination<{ success: User }>(
      "/profile/auth/get-me?include=file,addresses",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((data) => {
        setUser(data.success); // Save user + token to context
      })
      .catch(() => {
        localStorage.removeItem("token");
      });
  }, []);

  const loadCategories = () => {
    const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/categories?is_wholesale=1&include=file&sort=sort&root=1&_f=json`;
    const url = selectedShop?.id ? `${baseUrl}&shop_id=${selectedShop.id}` : baseUrl;

    axios
      .get(url)
      .then(({ data }) => {
        const items = data.data;
        setSystem((prev) => {
          return {
            ...prev,
            parent_categories: items,
          };
        });
      })
      .catch((error) => { });
  };
  useEffect(() => {
    loadCategories();
  }, [selectedShop]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (user) {
      getWithoutPagination(
        "/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
        .then((data: CartItem[]) => {
          setSystem((prev) => {
            return {
              ...prev,
              cart: data,
            };
          });
        })
        .catch(() => { });

      getAll<Address>("/profile/addresses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((data) => {
          setSystem((prev) => {
            return {
              ...prev,
              addresses: data.data,
            };
          });
        })
        .catch(() => { });

      getAll<WaitingProduct>("/profile/product-notifies", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((data) => {
        setSystem((prev) => {
          return {
            ...prev,
            waiting_products: data.data || [],
          };
        });

      }).catch(() => { });
    }
  }, [user]);

  return null; // no UI
}
