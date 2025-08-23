import React, { useState } from "react";
import get from "lodash/get";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { getWithoutPagination } from "@/lib/api/api";
import { CartItem, useSystem } from "@/context/system-context";
import helpers from "@/helpers";
import Link from "next/link";

const DrawerCartItem = ({item, discount_percent}: { item: CartItem, discount_percent?: number }) => {
    const { setSystem } = useSystem();
    const [loading, setLoading] = useState(false);

    const {hasSale, percent, salePrice, price} = helpers.calcProductPriceAndSalePrice(item)
    const newSalePrice = discount_percent > 0 ? discount_percent * price / 100 : 0
    const unixTime = Math.floor(Date.now() / 1000);

    const quantity = get(item, "quantity") ? Number(item.quantity) : 0;
    const productQuantity = get(item, "product.quantity")
        ? Number(item.product.quantity)
        : 0;

    function detach() {
        setLoading(true);
        try {
            api
                .post(`/profile/cart/update/${item.id}`, {
                    quantity: 0
                })
                .then(() => {
                    // toast.warning("Товар удалён из корзины!");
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
            if (e instanceof Error) {
            }
            toast.error("Произошла ошибка при выполнении запроса.");
            setLoading(false);
        }
    }
    function attach(quantity) {
        setLoading(true);
        try {
            api
                .post(`/profile/cart/update/${item.id}`, {
                    quantity: quantity,
                })
                .then(() => {
                    // toast.success("Успешно изменено количество!");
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
            if (e instanceof Error) { }
            toast.error("Произошла ошибка при выполнении запроса.");
            setLoading(false);
        }
    }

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
        <div className="flex items-center gap-6.5 max-md:gap-2">
            <X
                size={21}
                color="#929fa5"
                className="shrink-0 cursor-pointer"
                onClick={() => detach()}
            />
            <div className="relative">
                <div className="w-[100px] h-[100px] border border-[#e0e0e0] rounded-lg p-2 flex items-center justify-center max-md:size-[60px]">
                    <Image
                        src={get(item, "product.file.thumbnails.small.src")}
                        alt={get(item, "product.translate.name", "")}
                        width={100}
                        height={100}
                        className="object-contain max-md:size-[60px]"
                    />
                </div>
                {(hasSale || discount_percent > 0) && (
                    <div className="absolute top-2 left-2 bg-[#0BA95A] text-white text-xs font-bold p-2 rounded-[8px] max-md:text-[10px] max-md:p-[2px] max-md:rounded-[5px] max-md:top-1.5 max-md:-right-1.5 max-md:left-auto">
                        -{discount_percent || percent}%
                    </div>
                )}
            </div>

            <div className="grow">
                <Link
                    href={`/products/detail/${get(item, 'product.slug')}`}
                    className="block w-[215px] !line-clamp-2 hover:text-third font-semibold text-[18px] text-[#000000] mb-[7px] max-md:text-sm max-md:mb-0.5 max-md:w-full"
                >
                    {get(item, "product.translate.name")}
                </Link>

                <div>
                    {(hasSale || discount_percent > 0) ? (
                        <div className="flex items-center gap-[5px] sm:flex-nowrap flex-wrap">
                            {price > 0 && (
                                <div className="text-sm text-third line-through max-md:text-[12px]">
                                    {helpers.convertToReadable(price * quantity)} сум
                                </div>
                            )}
                            {discount_percent > 0 ? (
                                <div className="text-lg font-bold text-[#3AB57C] max-md:text-[14px]">
                                    {helpers.convertToReadable((price - newSalePrice) * quantity)}  сум
                                </div>
                            ) : (
                                <div className="text-lg font-bold text-[#3AB57C] max-md:text-[14px]">
                                    {helpers.convertToReadable((price - salePrice) * quantity)}  сум
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="">
                            <div className="text-lg font-bold text-[#3AB57C]">
                                {helpers.convertToReadable(price * quantity)} сум
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="py-4 px-5 flex items-center border-2 border-[#e0e0e0] rounded-[8px] max-md:p-[8px_10px]">
                    <button
                        onClick={() => {
                            if (quantity - 1 > 0) {
                                attach(quantity - 1);
                            } else {
                                toast.error(`Минимум ${quantity} ед. в заказе`);
                            }
                        }}
                        className="flex items-center justify-center text-[#000] cursor-pointer"
                    >
                        <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-medium text-center max-md:text-sm max-md:px-2">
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
                        className="flex items-center justify-center text-[#000] cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};
// @ts-ignore
export default DrawerCartItem;
