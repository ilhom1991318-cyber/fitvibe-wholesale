"use client";

import { useSystem } from "@/context/system-context";
import { Drawer } from "./Drawer";
import { useTranslations } from "next-intl";
import { ArrowRight, ShoppingCart, X } from "lucide-react";
import helpers from "@/helpers";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import DrawerCartItem from "./DrawerCartItem";
import { cn } from "@/lib/utils";
import {get, groupBy} from "lodash";

export const CartDrawer = () => {
    const t = useTranslations();
    const { isCartDrawerOpen, setOpenDrawer, system } = useSystem();
    const cartProducts = system.cart;

    const [totalProducts, setTotalProducts] = useState(0);
    const [totalSale, setTotalSale] = useState(0);

    const groupedItems = groupBy(cartProducts, 'recommendation_hash');
    const groupedItemsArray = Object.values(groupedItems)

    useEffect(() => {
        let totalPrice = 0;
        let totalSale = 0;
        groupedItemsArray.forEach(items => {
            const mainProduct = items.find(i => i.is_main === 1);

            items.forEach(item => {
                const a = get(mainProduct, 'product.recommended_products', []).find(pr => pr.product_id === item.product_id);
                const b = get(a, 'discount_percent') ? Number(a.discount_percent) : 0;
                const c = b > 0 ? (Number(item.product.price) * b / 100) : 0

                const quantity = item.quantity ? Number(item.quantity) : 1;
                const {price, salePrice} = helpers.calcProductPriceAndSalePrice(item);
                totalPrice += price * quantity;
                totalSale += (salePrice + c) * quantity;
            })
        })
        setTotalProducts(totalPrice)
        setTotalSale(totalSale)
    }, [JSON.stringify(cartProducts)]);

    // Disable body scroll when drawer is open
    useEffect(() => {
        if (isCartDrawerOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        // Cleanup function to reset overflow when component unmounts
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isCartDrawerOpen]);


    return (
        <Drawer isOpen={isCartDrawerOpen} onClose={() => setOpenDrawer(false)}>
            <div className="h-screen flex flex-col p-[50px_30px] max-md:p-[25px_20px] max-md:h-[90vh]">
                <div className="flex items-center justify-between mb-7 max-md:mb-3">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">
                        {t("Shopping Cart")}
                        {cartProducts.length > 0 && (
                            <span className="text-[#7d7d7d] ml-[5px]">
                                ({cartProducts.length.toString().padStart(2, "0")})
                            </span>
                        )}
                    </h1>

                    <button
                        className="py-2 px-[15px] flex items-center gap-2.5 text-[#929fa5] border border-[#D9D9D9] rounded-[52px] cursor-pointer max-md:p-2"
                        onClick={() => setOpenDrawer(false)}
                    >
                        <X className="w-5 h-5 text-[#929fa5]" />
                        <span className="max-md:hidden">{t("Close")}</span>
                    </button>
                </div>

                {/* Cart Items */}
                <div
                    className={cn(
                        "grow max-h-[calc(100vh-282px)] overflow-y-auto mb-5 space-y-5 no-scrollbar max-md:max-h-[calc(90vh-222px)]",
                    )}
                >
                    {groupedItemsArray.map(items => {
                        const hasHash = items[0].recommendation_hash;
                        const mainProduct = items.find(i => i.is_main === 1);
                        const extraProducts = items.filter(i => i.is_main !== 1);
                        return(
                            <>
                                {hasHash ? (
                                    <>
                                        {mainProduct && (
                                            <DrawerCartItem item={mainProduct} discount_percent={0}/>
                                        )}
                                        {extraProducts.sort((a,b) => a.product_id - b.product_id).map(p => {
                                            const item = get(mainProduct, 'product.recommended_products', []).find(pr => pr.product_id === p.product_id);
                                            const percent = get(item, 'discount_percent') ? Number(item.discount_percent) : 0;
                                            return(
                                                <DrawerCartItem key={p.product_id} item={p} discount_percent={percent}/>
                                            )
                                        })}
                                    </>
                                ) : items.sort((a,b) => b.id - a.id).map(item => {
                                    return(
                                        <DrawerCartItem key={item.product_id} item={item} discount_percent={0}/>
                                    )
                                })}
                            </>
                        )
                    })}

                    {cartProducts.length < 1 && (
                        <div className="flex flex-col items-center justify-center min-h-[300px] text-center bg-gray-50 rounded-xl p-8 shadow-sm">
                            <ShoppingCart className="w-12 h-12 text-gray-400 mb-4" />
                            <div className="text-xl font-semibold text-gray-800 mb-2">
                                Корзина пуста
                            </div>
                            <div className="text-gray-600 mb-6">
                                Товары в корзине отсутствуют, <br /> перейдите в каталог чтобы
                                добавить товары
                            </div>
                            <Link
                                href="/products"
                                className="px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                            >
                                Перейти в каталог
                            </Link>
                        </div>
                    )}
                </div>
                <div className="mb-7.5 flex justify-between items-center max-md:mb-4">
                    <span className="font-medium text-[#141721]">{t("Всего")}:</span>
                    <span className="text-[#191C1F] font-bold text-2xl">
                        {helpers.convertToReadable(totalProducts - totalSale)} сум
                    </span>
                </div>

                <div className="flex flex-col md:flex-row gap-5">
                    <button
                        className="cursor-pointer w-full md:w-[50%] border hover:bg-[#f5f5f5] text-[#141721] font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors text-sm md:text-base"
                        onClick={() => setOpenDrawer(false)}
                    >
                        {t("Продолжить покупки")}
                    </button>

                    <Link
                        href={"/checkout"}
                        className="w-full md:w-[50%]"
                        onClick={() => setOpenDrawer(false)}
                    >
                        <button className="cursor-pointer w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors text-sm md:text-base">
                            {t("Оформить заказ")}
                            <ArrowRight className="w-5 h-5 max-md:size-4" />
                        </button>
                    </Link>
                </div>
            </div>
        </Drawer>
    );
};
