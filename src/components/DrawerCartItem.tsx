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

const DrawerCartItem = ({ item }: { item: CartItem }) => {
    const { setSystem } = useSystem();
    const [, setLoading] = useState(false);

    const currentTimestamp = Math.floor(Date.now() / 1000);
    const promotion_group = get(item, "product.promotion_group") || {
        status: 0,
        start_date: 0,
        end_date: 0,
    };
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
                })
                .then(() => {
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
                .post("/profile/cart/attach", {
                    product_id: item.product_id,
                    quantity: quantity,
                })
                .then(() => {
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
            if (e instanceof Error) { }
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
                {is_active_promotion_group && (
                    <div className="absolute top-2 left-2 bg-[#0BA95A] text-white text-xs font-bold p-2 rounded-[8px] max-md:text-[10px] max-md:p-[2px] max-md:rounded-[5px] max-md:top-1.5 max-md:-right-1.5 max-md:left-auto">
                        -{promotion_group_percent}%
                    </div>
                )}
            </div>

            <div className="grow">
                <Link
                    href={`/products/detail/${item.product.slug}`}
                    className="block w-[215px] !line-clamp-2 hover:text-third font-semibold text-[18px] text-[#000000] mb-[7px] max-md:text-sm max-md:mb-0.5 max-md:w-full"
                >
                    {get(item, "product.translate.name")}
                </Link>

                <div>
                    {is_active_promotion_group ? (
                        <div className="flex items-center gap-[5px]">
                            {price > 0 && (
                                <div className="text-sm text-third line-through max-md:text-[12px]">
                                    {helpers.convertToReadable(price * quantity)} сум
                                </div>
                            )}
                            <div className="text-lg font-bold text-[#3AB57C] max-md:text-[14px]">
                                {helpers.convertToReadable(
                                    (price - (price * promotion_group_percent) / 100) * quantity
                                )}{" "}
                                сум
                            </div>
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

export default DrawerCartItem;
