"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { getOrders } from "@/lib/api/orders";
import { Order } from "@/types/orders";
import { ApiResponse } from "@/types/api";
import { useTranslations } from "next-intl";
import helpers from "@/helpers";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import ReviewModal from "@/components/review-modal";
import FooterMobile from "@/components/footer/footer-mobile";

const Page = () => {
    const t = useTranslations("");
    const router = useRouter();

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [openAccordion, setOpenAccordion] = useState<string[]>([]);

    useEffect(() => {
        setLoading(true);
        getOrders({
            sort: "-id",
            include: "goods.product.file,branch,address",
        })
            .then((response: ApiResponse<Order>) => {
                setOrders(response.data || []);
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    const getStatusBadge = (status: number) => {
        switch (status) {
            case 0:
                return {
                    text: t("Ожидание подтверждения"),
                    color: "text-[#000000]",
                    bg: "bg-[#000000]",
                };
            case 1: // STATUS_CREATED
                return {
                    text: t("Заказ собирается"),
                    color: "text-[#2196f3]",
                    bg: "bg-[#f7f8f7]",
                };
            case 9:
                return {
                    text: t("В пути"),
                    color: "text-[#ff9211]",
                    bg: "bg-[#f0f8f0]",
                };
            case 10: // STATUS_COMPLETED
                return {
                    text: t("Доставлено"),
                    color: "text-[#00b050]",
                    bg: "bg-[#f0f8f0]",
                };
            case 11: // STATUS_REJECTED
                return {
                    text: t("Отменено"),
                    color: "text-[#ff0000]",
                    bg: "bg-[#fff0f0]",
                };
            default:
                return {
                    text: "Unknown",
                    color: "text-gray-500",
                    bg: "bg-gray-100",
                };
        }
    };

    const formatPrice = (price: string) => {
        return parseInt(price).toLocaleString() + " so'm";
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("ru-RU", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="flex justify-center p-8">{t("Loading orders")}...</div>
        );
    }

    return (
        <div>
            <FooterMobile />
            <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <h2 className="text-base font-bold text-white">{t('Profile')}</h2>
            </div>
            <section className="space-y-5 mb-[30px] mt-4">
                {orders.length === 0 ? (
                    <div className="text-center p-8">
                        <p className="text-gray-500">{t("No orders found")}</p>
                    </div>
                ) : (
                    orders.map((order) => {
                        const statusInfo = getStatusBadge(order.status);
                        const goods = order.goods.filter((g) => g.product.upc !== "00000000");
                        const hasDelivery = order.goods.find(
                            (g) => g.product.upc === "00000000"
                        );

                        const billz_cashback = order.billz_cashback
                            ? Number(order.billz_cashback)
                            : 0;
                        const referral_cashback = order.referral_cashback
                            ? Number(order.referral_cashback)
                            : 0;
                        const total_price = order.total_price ? Number(order.total_price) : 0;
                        return (
                            <Card
                                key={order.id}
                                className="p-[20px] shadow-none border-none gap-0"
                            >
                                <div className="flex items-center gap-5.5 pb-3 border-b-1">
                                    <strong className="w-[150px] font-semibold text-[14px] leading-[1] text-black">
                                        {t("Order")} ID:
                                    </strong>
                                    <strong className="font-semibold text-[14px] leading-[1] text-black">
                                        {order.id}
                                    </strong>
                                </div>

                                <div className="mb-[15px]">
                                    <div className="flex items-stretch gap-5.5 py-1 border-b-1">
                                        <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                            {t("Status")}:
                                        </span>
                                        <div className="">
                                            <div className={`${statusInfo.color} text-[12px]`}>
                                                # {statusInfo.text}
                                            </div>
                                            <p className="text-[12px] text-[#1111114d]">
                                                {t("Updated")} {formatDate(order.updated_at)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-5.5 py-1 border-b-1">
                                        <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                            {t("Date")}:
                                        </span>
                                        <p className="font-medium text-sm">
                                            {formatDate(order.created_at)}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-5.5 py-1 border-b-1">
                                        <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                            {order.delivery_type === 1
                                                ? `${t("Delivery address")}:`
                                                : `${t("Pickup point")}:`}
                                        </span>
                                        <p className="font-medium text-sm">
                                            {order.delivery_type === 1
                                                ? order.address?.address || "N/A"
                                                : order.branch?.address_ru || "N/A"}
                                        </p>
                                    </div>

                                    {order.goods_price && (
                                        <div className="flex items-center gap-5.5 py-1 border-b-1">
                                            <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                                {t("Товары")}:
                                            </span>
                                            <p className="font-medium text-sm">
                                                {helpers.convertToReadable(Number(order.goods_price) + Number(order.discount_price))} сум
                                            </p>
                                        </div>
                                    )}

                                    {Number(order.discount_price) > 0 && (
                                        <div className="flex items-center gap-5.5 py-1 border-b-1">
                                            <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                              {t("Скидки")}:
                                            </span>
                                            <p className="font-medium text-sm text-[#FF385C] ml-[-11px]">
                                                - {helpers.convertToReadable(order.discount_price)} сум
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-5.5 py-1 border-b-1">
                                        <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                          {t("Предварительная стоимость")}:
                                        </span>
                                        <p className="font-medium text-sm">
                                            {helpers.convertToReadable(order.goods_price)} сум
                                        </p>
                                    </div>

                                    {Number(order.delivery_price) > 0 && (
                                        <div className="flex items-center gap-5.5 py-1 border-b-1">
                                            <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                              {t("Доставка")}:
                                            </span>
                                            <p className="font-medium text-sm">
                                                {helpers.convertToReadable(order.delivery_price)} сум
                                            </p>
                                        </div>
                                    )}

                                    {billz_cashback > 0 && (
                                        <div className="flex items-center gap-5.5 py-1 border-b-1">
                                            <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                              {t("Оплачено с кэшбэка")}:
                                            </span>
                                            <p className="font-medium text-sm text-[#FF385C] ml-[-11px]">
                                                - {helpers.convertToReadable(billz_cashback)} сум
                                            </p>
                                        </div>
                                    )}
                                    {referral_cashback > 0 && (
                                        <div className="flex items-center gap-5.5 py-1 border-b-1">
                                            <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                              {t("Оплачено с вознаграждения")}:
                                            </span>
                                            <p className="font-medium text-sm text-[#FF385C] ml-[-11px]">
                                                - {helpers.convertToReadable(referral_cashback)} сум
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-5.5 py-1">
                                        <span className="w-[150px] min-w-[150px] text-[#11111180] text-sm">
                                            {t("К оплате")}:
                                        </span>
                                        <p className="text-sm font-bold">
                                            {helpers.convertToReadable(total_price - billz_cashback - referral_cashback)}{" "}
                                            сум
                                        </p>
                                    </div>
                                </div>

                                <Accordion
                                    type="multiple"
                                    value={openAccordion}
                                    onValueChange={setOpenAccordion}
                                    className="space-y-6"
                                >
                                    <AccordionItem value={order.id.toString()} className="pb-0">
                                        <AccordionTrigger className="px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                                            <span className="text-sm font-semibold">
                                                {t("Products")} - {goods.length}
                                            </span>
                                        </AccordionTrigger>
                                        <AccordionContent className="pt-5 px-0 pb-0">
                                            {goods.map((good) => (
                                                <div key={good.id} className="mb-2.5 pb-2.5 border-b">
                                                    <Image
                                                        src={
                                                            good.product.file?.thumbnails?.small?.src ||
                                                            "/images/product-placeholder.png"
                                                        }
                                                        width={114}
                                                        height={114}
                                                        alt={good.product.name}
                                                        className="block mb-2.5 border border-[#00000026] rounded-[8px] object-cover"
                                                    />
                                                    <div className="flex justify-between items-center grow">
                                                        <div>
                                                            <div className="flex gap-5.5">
                                                                <span className="w-[135px] shrink-0 text-[#11111180] text-[12px] font-medium whitespace-nowrap">
                                                                    {t("Product name")}:
                                                                </span>
                                                                <Link
                                                                    href={`/products/detail/${good.product.slug}`}
                                                                    className="text-[12px] font-medium hover:text-third"
                                                                >
                                                                    {good.product.name}
                                                                </Link>
                                                            </div>
                                                            <div className="flex items-center gap-5.5">
                                                                <span className="w-[135px] text-[#11111180] text-[12px] font-medium">
                                                                    {t("Quantity")}:
                                                                </span>
                                                                <p className="text-[12px] font-medium">
                                                                    {good.quantity}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-5.5">
                                                                <span className="w-[135px] text-[#11111180] text-[12px] font-medium">
                                                                    {t("UPC")}:
                                                                </span>
                                                                <p className="text-[12px] font-medium">
                                                                    {good.product.upc}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-5.5">
                                                                <span className="w-[135px] text-[#11111180] text-[12px] font-medium">
                                                                    {t("Price")}:
                                                                </span>
                                                                <p className="text-[12px] font-medium">
                                                                    {formatPrice(good.price)}
                                                                </p>
                                                            </div>
                                                            <div>
                                                                <ReviewModal productId={good.id} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            </Card>
                        );
                    })
                )}
            </section>
        </div>
    );
};

export default Page;
