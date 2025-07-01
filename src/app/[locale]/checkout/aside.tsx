import React, {useEffect, useState} from 'react';
import {Card, CardContent} from "@/components/ui/card";
import {ArrowRight} from "lucide-react";
import {useSystem} from "@/context/system-context";
import get from "lodash/get";
import Image from "next/image"
import helpers from "@/helpers";
import {useTranslations} from "next-intl";

type CartItem = {
    product_id: number;
    quantity: number;
};

const Aside = () => {
    const { system } = useSystem();
    const cartProducts = system.cart;
    const t = useTranslations("");

    const [totalProducts, setTotalProducts] = useState(0);
    const [totalSale, setTotalSale] = useState(0);

    useEffect(() => {
        let totalProducts = 0;
        let totalSale = 0;
        cartProducts.forEach(item => {
            const quantity = item.quantity;
            const {price, salePrice} = helpers.calcProductPriceAndSalePrice(item);
            totalProducts += price * quantity;
            totalSale += salePrice * quantity;
        })
        setTotalProducts(totalProducts)
        setTotalSale(totalSale)
    }, [cartProducts]);

    return (
        <Card className="p-5 border border-gray-200 rounded-[18px] shadow-none">
            <CardContent className="p-0">
                <div className="space-y-5">
                    {cartProducts.map((item: CartItem) => {
                        const price = get(item, 'product.price') ? Number(item.product.price) : 0;
                        return(
                            <div className="flex space-x-4" key={item.product_id}>
                                <Image
                                    src={get(item, 'product.file.thumbnails.small.src')}
                                    width={100}
                                    height={100}
                                    alt={get(item, 'product.translate.name', "")}
                                    className="block border border-[#00000026] rounded-[8px] h-[100px] w-[100px] p-2"
                                />
                                <div className="flex justify-between items-center grow">
                                    <h3 className="max-w-[300px] w-full text-[18px] font-semibold text-gray-900 leading-normal">
                                        {get(item, 'product.translate.name')}
                                    </h3>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-[18px] leading-normal font-medium text-[#FF385C]">
                                          {item.quantity} x
                                        </span>
                                        <span className="ml-1 text-[21px] font-medium leading-normal text-[#111111]">
                                          {helpers.convertToReadable(price)} сум
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {/* Summary */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-[#141721]">{t("Товары")}:</span>
                            <span className="font-bold text-[#ff4d6d] text-lg">
                              {helpers.convertToReadable(totalProducts)} сум
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-[#141721]">{t("Скидка")}:</span>
                            <span className="text-[#000000]">
                             {helpers.convertToReadable(totalSale)} сум
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-[#141721]">{t("Всего")}:</span>
                            <span className="text-[#000000]">
                             {helpers.convertToReadable(totalProducts - totalSale)} сум
                            </span>
                        </div>
                    </div>

                    <button className="w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
                        {t("Оформить заказ")}
                        <ArrowRight className="w-5 h-5"/>
                    </button>
                </div>
            </CardContent>
        </Card>
    );
};

export default Aside;
