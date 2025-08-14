"use client";
import { Product } from "@/types/products";
import { WaitingProduct } from "@/types/waiting-products";
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import axios from "axios";
import { getWithoutPagination } from "@/lib/api/api";

type Category = {
  id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
};

type Favorite = number;

export type CartItem = {
  id: number,
  is_main: number;
  recommendation_hash: string;
  product: Product;
  product_id: number;
  quantity: number;
  user_id: number;
  with_recommended: number;
  discount_percent?: string | number;
};

export type Addresses = Address[];

export interface Address {
  id: number;
  user_id: number;
  address: string;
  lat: string;
  lng: string;
  is_default: number;
  created_at: string;
  updated_at: string;
}
type SystemType = {
  cart?: CartItem[];
  favorites?: Favorite[];
  parent_categories?: Category[];
  addresses?: Address[];
  waiting_products?: WaitingProduct[];
  recommendedProducts?: Product[];
};

type SystemContextType = {
  system: SystemType;
  isCartDrawerOpen: boolean;
  setSystem: React.Dispatch<React.SetStateAction<SystemType>>;
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  loadCartProducts: React.Dispatch<React.SetStateAction<void>>;
};

const defaultValue: SystemContextType = {
  system: {
    cart: [],
    favorites: [],
    parent_categories: [],
    addresses: [],
    waiting_products: [],
    recommendedProducts: [],
  },
  isCartDrawerOpen: false,
  setOpenDrawer: () => { },
  setSystem: () => { },
  loadCartProducts: () => { },
};

const SystemContext = createContext<SystemContextType>(defaultValue);

export const SystemProvider = ({ children }: { children: ReactNode }) => {
  // localStorage-dan favorites-ni olish
  const getInitialFavorites = () => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("favorites");
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  };

  const [system, setSystem] = useState<SystemType>({
    ...defaultValue.system,
    favorites: getInitialFavorites(),
  });
  const unixTime = Math.floor(Date.now() / 1000);
  const [isCartDrawerOpen, setOpenDrawer] = useState<boolean>(defaultValue.isCartDrawerOpen);

  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products?per_page=50&sort=recommended&include=file,translate,promotionGroup`);
        setSystem(prev => ({
          ...prev,
          recommendedProducts: res.data?.data || [],
        }));
      } catch (error) {
        console.error("Error fetching recommended products:", error);
      }
    };

    fetchRecommended();
  }, []);

  const loadCartProducts = () => {
    const token = localStorage.getItem("token");
    getWithoutPagination(
      `/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate&_t=${unixTime}`,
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
  };

  return (
    <SystemContext.Provider value={{ loadCartProducts, system, setSystem, isCartDrawerOpen, setOpenDrawer }}>
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error("useSystem must be used inside a SystemProvider");
  }
  return context;
};
