import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { CartItem, useSystem } from "@/context/system-context";
import get from "lodash/get";
import Image from "next/image";
import helpers from "@/helpers";
import { useTranslations } from "next-intl";
import Link from "next/link"
import { cn } from "@/lib/utils";
import groupBy from "lodash/groupBy"

const Aside = ({ deliveryPriceStandard, cashbackAmount, loading, address, referralAmount }) => {
    const { system } = useSystem();
    const cartProducts = system.cart;
    const t = useTranslations("");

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

    const hasDeliveryPrice = get(address, 'region_id') === 12;
    const deliveryPrice = hasDeliveryPrice ? deliveryPriceStandard : 0;


    // Render single product item
    const renderProductItem = (item: CartItem, discount_percent=0) => {
        const {price, salePrice, percent} = helpers.calcProductPriceAndSalePrice(item)
        const newSalePrice = discount_percent > 0 ? discount_percent * price / 100 : 0

        return (
            <div className={cn("flex space-x-4")}>
                <Image
                    src={get(item, "product.file.thumbnails.small.src")}
                    width={100}
                    height={100}
                    alt={get(item, "product.translate.name", "")}
                    className="object-contain block border border-[#00000026] rounded-[8px] h-[100px] w-[100px] p-2 max-md:size-[80px]"
                />
                <div className="flex justify-between items-center grow max-[900px]:items-stretch max-[500px]:flex-col relative">
                    <Link href={`/products/detail/${item.product.slug}`} className={cn("block hover:text-third max-w-[300px] w-full text-[16px] font-semibold text-gray-900 leading-normal",
                        "max-md:text-sm"
                    )}>
                        {get(item, "product.translate.name")}
                    </Link>
                    <div className="flex items-center justify-between mt-2 shrink-0 max-[500px]:justify-start">
                        <span className="text-[16px] leading-normal font-medium text-[#FF385C] max-md:text-sm max-[450px]:!text-[12px]">
                            {item.quantity} x
                        </span>
                        <span className="ml-1 text-[16px] font-medium leading-normal text-[#111111] max-md:text-[18px] max-[450px]:!text-sm">
                            {helpers.convertToReadable(price - salePrice - newSalePrice)} сум
                        </span>
                    </div>
                    {/* Discount badge for recommended products */}
                    {(percent > 0 || discount_percent > 0) && (
                        <div className="absolute top-0 right-0 bg-green-500 text-white px-2 py-1 rounded-full text-xs max-[500px]:left-[-45px] max-[500px]:right-auto max-[500px]:text-[10px]">
                            -{discount_percent || percent}%
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <>
            <Card className="p-5 border border-gray-200 rounded-[18px] shadow-none max-[450px]:p-0 max-[450px]:border-none">
                <CardContent className="p-0">
                    <div className="space-y-8">
                        {groupedItemsArray.map((items,ind) => {
                            return(
                                <div className='space-y-3' key={ind}>
                                    {items.map(item => {
                                        return(
                                            <div key={item.product_id}>
                                                {renderProductItem(item)}
                                            </div>
                                        )
                                    })}
                                </div>
                            )
                        })}

                        {/* Summary */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Товары")}:</span>
                                <span className="">
                                    {helpers.convertToReadable(totalProducts)} сум
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Скидки")}:</span>
                                <span className="text-third">
                                    - {helpers.convertToReadable(totalSale)} сум
                                </span>
                            </div>
                            <div className="flex justify-between items-center font-bold border-t border-gray-200 pt-2">
                                <span className="text-[#141721]">{t("Предварительная стоимость")}:</span>
                                <span className="shrink-0">
                                    {helpers.convertToReadable(totalProducts - totalSale)} сум
                                </span>
                            </div>
                            <div className="flex justify-between items-center gap-1.5">
                                <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Доставка")}:</span>
                                <span className="text-[#141721] text-right max-[450px]:text-sm">
                                    {hasDeliveryPrice ? (
                                        <>
                                            {helpers.convertToReadable(deliveryPrice)} сум
                                        </>
                                    ) : <> Доставка почтой — <br /> отдельное оформление и оплата </>}
                                </span>
                            </div>

                            <div className="flex justify-between pt-2 items-center font-bold text-lg border-t border-gray-200">
                                <span className="text-[#141721]">{t("Всего")}:</span>
                                <span className="">
                                    {helpers.convertToReadable(totalProducts - totalSale - cashbackAmount - referralAmount + deliveryPrice)} сум
                                </span>
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className={`${loading ? 'btn--loading' : ''} w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                        >
                            {t("Оформить заказ")} {loading ? '...' : ''}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </CardContent>
            </Card>
        </>
    );
};

export default Aside;
