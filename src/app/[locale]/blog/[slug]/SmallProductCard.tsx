"use client";
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import get from "lodash/get";
import Favorite from "@/app/[locale]/products/components/favorite";
import helpers from "@/helpers";
import { CartItem, useSystem } from "@/context/system-context";
import { useUser } from "@/context/user-context";
import { useRouter } from "next/navigation";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { getWithoutPagination } from "@/lib/api/api";
import { Clock } from "lucide-react";

const SmallProductCard = ({
  item,
  className = "",
}: {
  item: any;
  className?: string;
}) => {
  const { system, setSystem, setOpenDrawer } = useSystem();
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const currentTimestamp = Math.floor(Date.now() / 1000);
  const promotion_group = get(item, "promotion_group") || { status: 0 };
  const promotion_group_percent = Number(
    get(item, "promotion_group.percent", 0)
  );
  const is_active_promotion_group =
    promotion_group.status === 1 &&
    promotion_group.start_date < currentTimestamp &&
    promotion_group.end_date > currentTimestamp;

  const price = get(item, "price") ? Number(item.price) : 0;
  const quantity = get(item, "quantity") ? Number(item.quantity) : 0;

  const cartItems = system.cart;
  const onCart = cartItems.find((c) => c.product_id === item.id);

  const handleClickOnCart = () => {
    if (user) {
      if (onCart) {
        detach();
      } else {
        attach();
      }
    } else {
      router.push("/auth");
    }
  };

  function attach() {
    setLoading(true);
    try {
      api
        .post("/profile/cart/attach", {
          product_id: item.id,
          quantity: 1,
        })
        .then((r) => {
          loadCartProducts();
          setLoading(false);
          setOpenDrawer(true);
        })
        .catch((e) => {
          const errorMessage = get(e, "response.data.errorMessage");
          const message = get(e, "response.data.message");
          toast.error(errorMessage ? errorMessage : message);
          setLoading(false);
        });
    } catch (e) {
      toast.error("Произошла ошибка при выполнении запроса.");
      setLoading(false);
    }
  }

  function detach() {
    setLoading(true);
    try {
      api
        .post("/profile/cart/detach-from-cart", {
          product_id: item.id,
        })
        .then((r) => {
          toast.warning("Товар удалён из корзины!");
          loadCartProducts();
          setLoading(false);
        })
        .catch((e) => {
          const errorMessage = get(e, "response.data.errorMessage");
          const message = get(e, "response.data.message");
          toast.error(errorMessage ? errorMessage : message);
          setLoading(false);
        });
    } catch (e) {
      toast.error("Произошла ошибка при выполнении запроса.");
      setLoading(false);
    }
  }

  const loadCartProducts = () => {
    const token = localStorage.getItem("token");
    getWithoutPagination(
      `/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate&_t=${currentTimestamp}`,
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
    <div
      className={cn(
        "product-card h-full border border-[#d8d8d8] rounded-[10px] flex flex-col relative",
        className
      )}
    >
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center bg-[rgba(255,255,255,0.5)] z-10 rounded-[10px]">
          <div
            className="w-6 h-6 border-4 border-t-transparent rounded-full animate-spin"
            style={{
              borderColor: "var(--third-color)",
              borderTopColor: "transparent",
            }}
          ></div>
        </div>
      )}
      
      <Link
        href={`/products/detail/${get(item, "slug")}`}
        className={"product-card__link"}
      ></Link>
      
      <div className="product-image-wrapper relative p-2">
        {is_active_promotion_group && (
          <Badge className="absolute top-2 left-2 w-[40px] h-[30px] p-0 bg-[#0ba95a] text-xs font-bold rounded-[6px]">
            -{promotion_group_percent}%
          </Badge>
        )}

        {item.shelf_life && (
          <div className="absolute bottom-[-10px] left-[15px] flex items-center gap-1 bg-third text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-md animate-pulse">
            <Clock className="h-2.5 w-2.5 min-w-2.5" />
            <span>Срок {helpers.formatDate(item.shelf_life)}</span>
          </div>
        )}

        {item && <Favorite item={item} />}
        
        <Image
          src={get(item, "file.thumbnails.small.src") || "/images/product.png"}
          alt={get(item, "translate.name")}
          width={120}
          height={100}
          className="product-img w-full h-[100px] object-contain rounded-lg"
        />
      </div>
      
      <div className="p-3 flex-grow flex flex-col justify-between gap-2">
        <h3 className="product-title font-medium text-sm line-clamp-2 leading-tight">
          <div>{get(item, "translate.name")}</div>
        </h3>
        
        <div className="flex items-center justify-between min-h-[32px]">
          <div className="flex flex-col">
            {is_active_promotion_group ? (
              <>
                <span className="text-third line-through text-xs leading-[100%]">
                  {helpers.convertToReadable(price)} сум
                </span>
                <strong className="text-[#3AB57C] font-bold text-sm leading-[100%]">
                  {helpers.convertToReadable(
                    price - (price * promotion_group_percent) / 100
                  )}{" "}
                  сум
                </strong>
              </>
            ) : (
              <strong className="text-[#3AB57C] font-bold text-sm leading-[100%]">
                {helpers.convertToReadable(price)} сум
              </strong>
            )}
          </div>
          
          {quantity > 0 && (
            <div
              onClick={handleClickOnCart}
              className={`${onCart ? "--active" : ""
                } product-add-to-bag w-[32px] h-[32px] cursor-pointer !p-0 rounded-full`}
            >
              <Image
                src={"/icons/bag.svg"}
                alt="Add to bag icon"
                width={14}
                height={14}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmallProductCard;
