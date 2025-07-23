import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { useSystem } from "@/context/system-context";
import { useUser } from "@/context/user-context";
import get from "lodash/get";
import Image from "next/image";
import helpers from "@/helpers";
import { useTranslations } from "next-intl";
import Link from "next/link"
import { cn } from "@/lib/utils";

type CartItem = {
    product_id: number;
    quantity: number;
    product: {
        slug: string
    }
};

const Aside = ({ deliveryPriceStandard, cashbackAmount, setCashbackAmount, loading, address }) => {
    const { system } = useSystem();
    const { user } = useUser();
    const cartProducts = system.cart;
    const t = useTranslations("");

    const [totalProducts, setTotalProducts] = useState(0);
    const [totalSale, setTotalSale] = useState(0);
    const [useCashback, setUseCashback] = useState(false);

    useEffect(() => {
        let totalProducts = 0;
        let totalSale = 0;
        cartProducts.forEach((item) => {
            const quantity = item.quantity;
            const { price, salePrice } = helpers.calcProductPriceAndSalePrice(item);
            totalProducts += price * quantity;
            totalSale += salePrice * quantity;
        });
        setTotalProducts(totalProducts);
        setTotalSale(totalSale);
    }, [cartProducts]);

    const billz_balance = get(user, 'billz_balance', 0);
    const hasDeliveryPrice = get(address, 'region_id') === 12;
    const deliveryPrice = hasDeliveryPrice ? deliveryPriceStandard : 0
    return (
        <Card className="p-5 border border-gray-200 rounded-[18px] shadow-none max-[450px]:p-0 max-[450px]:border-none">
            <CardContent className="p-0">
                <div className="space-y-5">
                    {cartProducts.map((item: CartItem) => {
                        const price = get(item, "product.price")
                            ? Number(get(item, "product.price"))
                            : 0;
                        return (
                            <div className="flex space-x-4" key={item.product_id}>
                                <Image
                                    src={get(item, "product.file.thumbnails.small.src")}
                                    width={100}
                                    height={100}
                                    alt={get(item, "product.translate.name", "")}
                                    className="block border border-[#00000026] rounded-[8px] h-[100px] w-[100px] p-2 max-md:size-[80px]"
                                />
                                <div className="flex justify-between items-center grow max-[900px]:items-stretch max-[500px]:flex-col">
                                    <Link href={`/products/detail/${item.product.slug}`} className={cn("block hover:text-third max-w-[300px] w-full text-[18px] font-semibold text-gray-900 leading-normal",
                                        "max-md:text-sm"
                                    )}>
                                        {get(item, "product.translate.name")}
                                    </Link>
                                    <div className="flex items-center justify-between mt-2 shrink-0 max-[500px]:justify-start">
                                        <span className="text-[18px] leading-normal font-medium text-[#FF385C] max-md:text-sm max-[450px]:!text-[12px]">
                                            {item.quantity} x
                                        </span>
                                        <span className="ml-1 text-[21px] font-medium leading-normal text-[#111111] max-md:text-[18px] max-[450px]:!text-sm">
                                            {helpers.convertToReadable(price)} сум
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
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
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Использованный кэшбэк")}:</span>
                            <span className="text-third text-right">
                                {cashbackAmount > 0 ? `- ${helpers.convertToReadable(cashbackAmount)}` : 0} сум
                            </span>
                        </div>

                        <div className="flex justify-between pt-2 items-center font-bold text-lg border-t border-gray-200">
                            <span className="text-[#141721]">{t("Всего")}:</span>
                            <span className="">
                                {helpers.convertToReadable(totalProducts - totalSale - cashbackAmount + deliveryPrice)} сум
                            </span>
                        </div>
                    </div>

                    {Number(billz_balance) > 0 && (
                        <div className="p-4 bg-[#FFF2F4] rounded-xl space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-[#111] font-semibold">Кешбэк:</span>
                                <span className="text-[#FF385C] font-bold text-lg">
                                    {helpers.convertToReadable(billz_balance)} сум
                                </span>
                            </div>

                            {!useCashback ? (
                                <button
                                    onClick={() => setUseCashback(true)}
                                    className="cursor-pointer text-sm text-[#FF385C] underline font-medium"
                                >
                                    Использовать кешбэк
                                </button>
                            ) : (
                                <div className="space-y-2">
                                    <input
                                        type="number"
                                        max={billz_balance}
                                        value={cashbackAmount > 0 ? cashbackAmount : ''}
                                        onChange={(e) => {
                                            const value = Number(e.target.value);
                                            if (value <= Number(billz_balance)) {
                                                setCashbackAmount(value);
                                            } else {
                                                setCashbackAmount(billz_balance);
                                            }
                                        }}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#FF385C]"
                                        placeholder="Введите сумму кешбэка"
                                    />
                                    <button
                                        onClick={() => {
                                            setUseCashback(false);
                                            setCashbackAmount(0);
                                        }}
                                        className="cursor-pointer text-xs text-gray-500 underline"
                                    >
                                        Отменить
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <button
                        disabled={loading}
                        type="submit"
                        // onClick={onSubmit}
                        className="w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                        {t("Оформить заказ")} {loading ? '...' : ''}
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </CardContent>
        </Card>
    );
};

export default Aside;
