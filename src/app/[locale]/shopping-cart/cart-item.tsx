import React, { useState } from "react";
import get from "lodash/get";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { getWithoutPagination } from "@/lib/api/api";
import { CartItem as CartItemType, useSystem } from "@/context/system-context";
import helpers from "@/helpers";
import Link from "next/link";
import { cn } from "@/lib/utils";

const CartItem = ({ item, isRecommended = false, isMain = false }) => {
  const { setSystem } = useSystem();
  const [loading, setLoading] = useState(false);
  console.log(item);


  const currentTimestamp = Math.floor(Date.now() / 1000);
  const promotion_group = get(item, "product.promotion_group") || { status: 0 };
  const promotion_group_percent = Number(
    get(item, "product.promotion_group.percent", 0)
  );
  const is_active_promotion_group =
    promotion_group.status === 1 &&
    promotion_group.start_date < currentTimestamp &&
    promotion_group.end_date > currentTimestamp;

  const price = get(item, "product.price") ? Number(item.product.price) : 0;
  const quantity = get(item, "quantity") ? Number(item.quantity) : 0;
  const productQuantity = get(item, "product.quantity")
    ? Number(item.product.quantity)
    : 0;

  function detach() {
    setLoading(true);
    try {
      api
        .post("/profile/cart/detach", {
          product_id: get(item, "product_id"),
          with_recommended: get(item, "with_recommended", 0),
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
  function attach(quantity) {
    setLoading(true);
    try {
      api
        .post("/profile/cart/attach", {
          product_id: item.product_id,
          quantity: quantity,
          with_recommended: get(item, "with_recommended", 0),
        })
        .then((r) => {
          toast.success("Успешно изменено количество!");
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
      "/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((data: CartItemType[]) => {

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
    <div className="max-[1100px]:p-[10px_0]">
      <div
        key={item.product_id}
        className="flex relative max-md:mb-2.5"
      >
        {loading && (
          <div className="absolute inset-0 flex justify-center items-center bg-[rgba(255,255,255,0.5)] z-10">
            <div
              className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin"
              style={{
                borderColor: "var(--third-color)",
                borderTopColor: "transparent",
              }}
            ></div>
          </div>
        )}

        <div className="relative mr-5">
          <div className="w-[152px] h-[152px] border border-[#e0e0e0] rounded-lg p-2 flex items-center justify-center max-md:size-[72px]">
            <Image
              src={get(item, "product.file.thumbnails.small.src")}
              alt={get(item, "product.translate.name", "")}
              width={152}
              height={152}
              className="object-contain max-md:size-[72px] shrink-0"
            />
          </div>
          {is_active_promotion_group && promotion_group_percent && (
            <div className="absolute top-2 left-2 bg-[#0BA95A] text-white text-xs font-bold p-2 rounded-[8px] max-md:text-[10px] max-md:p-[2px] max-md:rounded-[5px] max-md:top-1.5 max-md:-right-1.5 max-md:left-auto">
              -{promotion_group_percent}%
            </div>
          )}
        </div>

        <div className="flex-1">
          <Link
            href={`/products/detail/${item.product.slug}`}
            className="block hover:text-third pr-4 font-semibold text-[18px] text-[#000000] mb-5 max-md:text-[12px] max-md:mb-[5px]"
          >
            {get(item, "product.name")}
          </Link>

          <div>
            {is_active_promotion_group ? (
              <div className="flex items-center gap-[5px] min-md:hidden">
                {price > 0 && (
                  <div className="text-sm text-third line-through mb-1">
                    {helpers.convertToReadable(price * quantity)} сум
                  </div>
                )}
                <div className="text-sm font-bold text-[#3AB57C]">
                  {helpers.convertToReadable(
                    (price - (price * promotion_group_percent) / 100) * quantity
                  )}{" "}
                  сум
                </div>
              </div>
            ) : (
              <div className="text-right min-md:hidden max-md:text-left">
                <div className="text-lg font-bold text-[#3AB57C]">
                  {helpers.convertToReadable(price * quantity)} сум
                </div>
              </div>
            )}
          </div>

          {!isRecommended && <div className="flex items-center gap-4 max-md:hidden">
            <div className="p-2 flex items-center border-2 border-[#e0e0e0] rounded-full">
              <button
                onClick={() => {
                  if (quantity - 1 > 0) {
                    attach(quantity - 1);
                  } else {
                    toast.error(`Минимум ${quantity} ед. в заказе`);
                  }
                }}
                className={cn("w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer", isMain && "!bg-white")}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 py-1 font-medium min-w-[40px] text-center">
                {item.quantity.toString().padStart(2, "0")}
              </span>
              <button
                onClick={() => {
                  if (quantity + 1 <= productQuantity) {
                    attach(quantity + 1);
                  } else {
                    toast.error(
                      `Максимум ${productQuantity} ед. в заказе. Остаток товара: ${productQuantity} ед.`
                    );
                  }
                }}
                className={cn("w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer", isMain && "!bg-white")}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => detach()}
              className={cn("p-2 text-[#323232] cursor-pointer bg-[#F7F8F7] rounded-full", isMain && "!bg-white")}
            >
              <X className="w-6 h-6" />
            </button>
          </div>}
        </div>

        {is_active_promotion_group ? (
          <div className="text-right max-md:hidden">
            {price > 0 && (
              <div className="text-sm text-third line-through mb-1">
                {helpers.convertToReadable(price * quantity)} сум
              </div>
            )}
            <div className="text-lg font-bold text-[#3AB57C]">
              {helpers.convertToReadable(
                (price - (price * promotion_group_percent) / 100) * quantity
              )}{" "}
              сум
            </div>
          </div>
        ) : (
          <div className="text-right max-md:hidden">
            <div className="text-lg font-bold text-[#3AB57C]">
              {helpers.convertToReadable(price * quantity)} сум
            </div>
          </div>
        )}
      </div>

      <div className="min-md:hidden flex items-center justify-end gap-5">
        <div>
          {/* Action Buttons */}
          {!isRecommended && (
            <button
              onClick={() => detach()}
              className={cn("p-2 text-[#323232] cursor-pointer bg-[#F7F8F7] rounded-full", isMain && "!bg-white")}
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {
          !isRecommended && <div className="p-2 flex items-center border border-[#e4e7e9] rounded-[8px]">
            <button
              onClick={() => {
                if (quantity - 1 > 0) {
                  attach(quantity - 1);
                } else {
                  toast.error(`Минимум ${quantity} ед. в заказе`);
                }
              }}
              className={cn("w-4 h-4 flex items-center justify-center text-[#000] rounded-full cursor-pointer", isMain && "!bg-white")}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 py-1 font-medium min-w-[40px] text-center text-sm">
              {item.quantity.toString().padStart(2, "0")}
            </span>
            <button
              onClick={() => {
                if (quantity + 1 <= productQuantity) {
                  attach(quantity + 1);
                } else {
                  toast.error(
                    `Максимум ${productQuantity} ед. в заказе. Остаток товара: ${productQuantity} ед.`
                  );
                }
              }}
              className={cn("w-4 h-4 flex items-center justify-center text-[#000] rounded-full cursor-pointer", isMain && "!bg-white")}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        }
      </div>
    </div>
  );
};

export default CartItem;
