import React, { useEffect, useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, AlertCircle } from "lucide-react";
import { CartItem, useSystem } from "@/context/system-context";
import { useUser } from "@/context/user-context";
import get from "lodash/get";
import Image from "next/image";
import helpers from "@/helpers";
import { useTranslations } from "next-intl";
import Link from "next/link"
import { cn } from "@/lib/utils";
import groupBy from "lodash/groupBy"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Aside = ({ deliveryPriceStandard, cashbackAmount, setCashbackAmount, loading, address, referralAmount, setReferralAmount }) => {
    const { system } = useSystem();
    const { user } = useUser();
    const cartProducts = system.cart;
    const t = useTranslations("");

    const [totalProducts, setTotalProducts] = useState(0);
    const [totalSale, setTotalSale] = useState(0);
    const [useCashback, setUseCashback] = useState(false);
    const [useReferralCashback, setUseReferralCashback] = useState(false);
    const [showValidationModal, setShowValidationModal] = useState(false);
    const [showCashbackValidationModal, setShowCashbackValidationModal] = useState(false);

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

    const referral_balance = get(user, 'referral_balance', 0);
    const billz_balance = get(user, 'billz_balance', 0);
    const hasDeliveryPrice = get(address, 'region_id') === 12;
    const deliveryPrice = hasDeliveryPrice ? deliveryPriceStandard : 0;

    // Check if all products are on discount
    const allProductsOnDiscount = useMemo(() => {
        if (cartProducts.length === 0) return false;

        return cartProducts.every(item => {
            const { percent } = helpers.calcProductPriceAndSalePrice(item);
            return percent > 0;
        });
    }, [cartProducts]);

    // Check if all products are from shops with disabled cashback
    const allProductsFromDisabledCashbackShops = useMemo(() => {
        if (cartProducts.length === 0) return false;
        
        return cartProducts.every(item => {
            const shopId = get(item, 'product.shop_id');
            
            // If shop_id is null, cashback is allowed
            if (shopId === null || shopId === undefined) return false;
            
            // Find shop in system shops
            const shop = system.shops?.find(s => s.id === shopId);
            
            // If shop not found or enabled_cashback is 0, cashback is disabled
            return !shop || shop.enabled_cashback === 0;
        });
    }, [cartProducts, system.shops]);

    // Get shops with enabled cashback for validation message
    const enabledCashbackShops = useMemo(() => {
        return system.shops?.filter(shop => shop.enabled_cashback === 1) || [];
    }, [system.shops]);

    // Check if all products have shop_id (not null) - for cashback validation
    const allProductsHaveShopId = useMemo(() => {
        if (cartProducts.length === 0) return false;
        
        return cartProducts.every(item => {
            const shopId = get(item, 'product.shop_id');
            return shopId !== null && shopId !== undefined;
        });
    }, [cartProducts]);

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
                            const hasHash = items[0].recommendation_hash;
                            const mainProduct = items.find(i => i.is_main === 1);
                            const extraProducts = items.filter(i => i.is_main !== 1);

                            return(
                                <div className='space-y-3' key={ind}>
                                    {hasHash ? (
                                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                            <h4 className="text-sm font-semibold text-blue-800">
                                                Комплект товаров ({items.length} товара)
                                            </h4>
                                            <div>
                                                <div className="text-xs font-medium text-blue-700 mb-2">Основной товар:</div>
                                                {renderProductItem(mainProduct)}
                                            </div>
                                            <div>
                                                <div className="text-xs font-medium text-blue-700 mb-2 mt-2">
                                                    Дополнительные товары ({extraProducts.length}):
                                                </div>
                                                <div className="space-y-3">
                                                    {extraProducts.map((recommendedItem) => {
                                                        const item = get(mainProduct, 'product.recommended_products', []).find(pr => pr.product_id === recommendedItem.product_id);
                                                        const percent = get(item, 'discount_percent') ? Number(item.discount_percent) : 0;

                                                        return(
                                                            <div key={recommendedItem.product_id}>
                                                                {renderProductItem(recommendedItem, percent)}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        items.map(item => {
                                            return(
                                                <div key={item.product_id}>
                                                    {renderProductItem(item)}
                                                </div>
                                            )
                                        })
                                    )}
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
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Использованный кэшбэк")}:</span>
                                <span className="text-third text-right">
                                    {cashbackAmount > 0 ? `- ${helpers.convertToReadable(cashbackAmount)}` : 0} сум
                                </span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="font-medium text-[#141721] max-[450px]:text-sm">{t("Использованный вознаграждения")}:</span>
                                <span className="text-third text-right">
                                    {referralAmount > 0 ? `- ${helpers.convertToReadable(referralAmount)}` : 0} сум
                                </span>
                            </div>

                            <div className="flex justify-between pt-2 items-center font-bold text-lg border-t border-gray-200">
                                <span className="text-[#141721]">{t("Всего")}:</span>
                                <span className="">
                                    {helpers.convertToReadable(totalProducts - totalSale - cashbackAmount - referralAmount + deliveryPrice)} сум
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
                                        type={"button"}
                                        onClick={() => {
                                            if (allProductsHaveShopId) {
                                                setShowCashbackValidationModal(true);
                                            } else {
                                                setUseCashback(true);
                                            }
                                        }}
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
                                            type={"button"}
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

                        {Number(referral_balance) > 0 && (
                            <div className="p-4 bg-[#FFF2F4] rounded-xl space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#111] font-semibold">Вознаграждения:</span>
                                    <span className="text-[#FF385C] font-bold text-lg">
                                        {helpers.convertToReadable(referral_balance)} сум
                                    </span>
                                </div>

                                {!useReferralCashback ? (
                                    <button
                                        type={'button'}
                                        onClick={() => {
                                            if (allProductsOnDiscount || allProductsFromDisabledCashbackShops) {
                                                setShowValidationModal(true);
                                            } else {
                                                setUseReferralCashback(true);
                                            }
                                        }}
                                        className="cursor-pointer text-sm text-[#FF385C] underline font-medium"
                                    >
                                        Использовать вознаграждения
                                    </button>
                                ) : (
                                    <div className="space-y-2">
                                        <input
                                            type="number"
                                            max={referral_balance}
                                            value={referralAmount > 0 ? referralAmount : ''}
                                            onChange={(e) => {
                                                const value = Number(e.target.value);
                                                if (value <= Number(referral_balance)) {
                                                    setReferralAmount(value);
                                                } else {
                                                    setReferralAmount(referral_balance);
                                                }
                                            }}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#FF385C]"
                                            placeholder="Введите сумму"
                                        />
                                        <button
                                            type={"button"}
                                            onClick={() => {
                                                setUseReferralCashback(false);
                                                setReferralAmount(0);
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
                            className={`${loading ? 'btn--loading' : ''} w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                        >
                            {t("Оформить заказ")} {loading ? '...' : ''}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </CardContent>
            </Card>

            {/* Validation Modal */}
            <Dialog open={showValidationModal} onOpenChange={setShowValidationModal}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <AlertCircle className="w-6 h-6 text-orange-500" />
                            Внимание
                        </DialogTitle>
                        <DialogDescription className="text-gray-600 mt-2">
                            {allProductsOnDiscount ? (
                                "Для использования вознаграждений необходимо добавить в корзину хотя бы один товар без скидки."
                            ) : allProductsFromDisabledCashbackShops ? (
                                <div>
                                    <p className="mb-2">Вознаграждения можно использовать только для товаров из следующих магазинов:</p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li className="font-medium">
                                            <Link href="/" className="text-blue-600 hover:text-blue-800 underline">
                                                Fitvibe
                                            </Link>
                                        </li>
                                        {enabledCashbackShops.map(shop => (
                                            <li key={shop.id} className="font-medium">
                                                <Link 
                                                    href={`/shop/${shop.id}`} 
                                                    className="text-blue-600 hover:text-blue-800 underline"
                                                >
                                                    {shop.name_ru || shop.name_en || shop.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-2 text-sm">
                                        Добавьте товары из этих магазинов в корзину, чтобы использовать вознаграждения.
                                    </p>
                                </div>
                            ) : (
                                "Для использования вознаграждений необходимо добавить в корзину хотя бы один товар без скидки."
                            )}
                        </DialogDescription>
                    </DialogHeader>
                    {allProductsOnDiscount && (
                        <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                                <div className="text-sm text-orange-800">
                                    <p className="font-medium mb-1">Почему это необходимо?</p>
                                    <p>Вознаграждения можно использовать только при покупке товаров без скидки. Все товары в вашей корзине сейчас имеют скидку.</p>
                                </div>
                            </div>
                        </div>
                    )}
                
                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={() => setShowValidationModal(false)}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                        >
                            Понятно
                        </button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Cashback Validation Modal */}
            <Dialog open={showCashbackValidationModal} onOpenChange={setShowCashbackValidationModal}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <AlertCircle className="w-6 h-6 text-orange-500" />
                            Внимание
                        </DialogTitle>
                        <DialogDescription className="text-gray-600 mt-2">
                            <div>
                                <p className="mb-2">Кешбэк можно использовать только для товаров из магазина <Link href="/" className="text-blue-600 hover:text-blue-800 underline font-medium">Fitvibe</Link>.</p>
                                <p className="text-sm">
                                    Все товары в вашей корзине принадлежат другим магазинам. Добавьте товары из магазина <Link href="/" className="text-blue-600 hover:text-blue-800 underline font-medium">Fitvibe</Link>, чтобы использовать кешбэк.
                                </p>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-orange-800">
                                <p className="font-medium mb-1">Почему это необходимо?</p>
                                <p>Кешбэк можно использовать только при покупке товаров из магазина <Link href="/" className="text-blue-600 hover:text-blue-800 underline font-medium">Fitvibe</Link>.</p>
                            </div>
                        </div>
                    </div>
                
                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={() => setShowCashbackValidationModal(false)}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                        >
                            Понятно
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Aside;
