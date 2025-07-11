import React, {useState} from 'react';
import get from "lodash/get";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import api from "@/lib/api/axios";
import {toast} from "react-toastify";
import {getWithoutPagination} from "@/lib/api/api";
import {useSystem} from "@/context/system-context";
import helpers from "@/helpers";
import Link from "next/link";

type CartItem = {
    product_id: number;
    quantity: number;
};

const CartItem = ({item}) => {
    const {setSystem} = useSystem();
    const [loading,setLoading] = useState(false)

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
    const productQuantity = get(item, "product.quantity") ? Number(item.product.quantity) : 0;

    function detach() {
        setLoading(true)
        try {
            api.post("/profile/cart/detach", {
                product_id: get(item, 'product_id')
            })
                .then(r => {
                    toast.warning("Товар удалён из корзины!");
                    loadCartProducts()
                    setLoading(false)
                })
                .catch(e => {
                    const errorMessage = get(e, 'response.data.errorMessage');
                    const message = get(e, 'response.data.message');
                    toast.error(errorMessage ? errorMessage : message);
                    setLoading(false)
                });
        } catch (e) {
            toast.error("Произошла ошибка при выполнении запроса.");
            setLoading(false)
        }
    }
    function attach(quantity) {
        setLoading(true)
        try {
            api.post("/profile/cart/attach", {
                product_id: item.product_id,
                quantity: quantity,
            })
                .then(r => {
                    toast.success("Успешно изменено количество!");
                    loadCartProducts()
                    setLoading(false)
                })
                .catch(e => {
                    const errorMessage = get(e, 'response.data.errorMessage');
                    const message = get(e, 'response.data.message');
                    toast.error(errorMessage ? errorMessage : message);
                    setLoading(false)
                });
        } catch (e) {
            toast.error("Произошла ошибка при выполнении запроса.");
            setLoading(false)
        }
    }

    const loadCartProducts = () => {
        const token = localStorage.getItem("token");
        getWithoutPagination(
            "/profile/cart?include=product.promotionGroup,product.productFiles.file,product.categories,product.file,product.translate",
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then((data: CartItem[]) => {
                setSystem(prev => {
                    return{
                        ...prev,
                        cart: data
                    }
                })
            })
            .catch(() => {
            });
    }

    return (
        <div key={item.product_id} className="flex items-center p-4 relative">
            {loading && (
                <div className="absolute inset-0 flex justify-center items-center bg-[rgba(255,255,255,0.5)] z-10">
                    <div
                        className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin"
                        style={{ borderColor: 'var(--third-color)', borderTopColor: 'transparent' }}
                    ></div>
                </div>
            )}

            <div className="relative mr-5">
                <div className="w-[152px] h-[152px] border border-[#e0e0e0] rounded-lg p-2 flex items-center justify-center">
                    <Image
                        src={get(item, 'product.file.thumbnails.small.src')}
                        alt={get(item, 'product.translate.name', "")}
                        width={152}
                        height={152}
                        className="object-contain"
                    />
                </div>
                {is_active_promotion_group && (
                    <div className="absolute top-2 left-2 bg-[#0BA95A] text-white text-xs font-bold p-2 rounded-[8px]">
                        -{promotion_group_percent}%
                    </div>
                )}
            </div>

            <div className="flex-1">
                <Link href={`/products/detail/${item.product.slug}`} className="block hover:text-third font-semibold text-[18px] text-[#000000] mb-5">
                    {get(item, 'product.translate.name')}
                </Link>

                <div className="flex items-center gap-4">
                    <div className="p-2 flex items-center border-2 border-[#e0e0e0] rounded-full">
                        <button
                            onClick={() => {
                                if(quantity - 1 > 0){
                                    attach(quantity - 1)
                                }else{
                                    toast.error(`Минимум ${quantity} ед. в заказе`)
                                }
                            }}
                            className="w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-1 font-medium min-w-[40px] text-center">
                      {item.quantity.toString().padStart(2, "0")}
                    </span>
                        <button
                            onClick={() => {
                                if(quantity + 1 <= productQuantity){
                                    attach(quantity + 1)
                                }else{
                                    toast.error(`Максимум ${productQuantity} ед. в заказе. Остаток товара: ${productQuantity} ед.`)
                                }
                            }}
                            className="w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <button
                        onClick={() => detach()}
                        className="p-2 text-[#323232] cursor-pointer bg-[#F7F8F7] rounded-full"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {is_active_promotion_group ? (
                <div className="text-right">
                    {price > 0 && (
                        <div className="text-sm text-third line-through mb-1">
                            {helpers.convertToReadable(price * quantity)} сум
                        </div>
                    )}
                    <div className="text-lg font-bold text-[#3AB57C]">
                        {helpers.convertToReadable((price - (price * promotion_group_percent) / 100) * quantity)} сум
                    </div>
                </div>
            ) : (
                <div className="text-right">
                    <div className="text-lg font-bold text-[#3AB57C]">
                        {helpers.convertToReadable(price * quantity)} сум
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartItem;
