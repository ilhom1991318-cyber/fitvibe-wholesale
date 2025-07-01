"use client";
import {useEffect, useState} from "react";
import { ArrowRight } from "lucide-react";
import {useTranslations} from "next-intl";
import {useSystem} from "@/context/system-context";
import CartItem from "./cart-item";
import helpers from "@/helpers";
import Link from "next/link";

export default function ShoppingCartPage() {
  const t = useTranslations("");
  const {system} = useSystem();
  const cartProducts = system.cart;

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
    <div className="container !py-8">
      <h1 className="text-2xl font-bold text-[#1a1a1a] mb-8">
        {t("Shopping Cart")}
        <span className="text-[#7d7d7d] ml-[5px]">
          ({cartProducts.length.toString().padStart(2, "0")})
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartProducts.sort((a,b) => a.product_id - b.product_id).map((item) => {
            return(
                <CartItem key={item.product_id} item={item}/>
            )
          })}
        </div>

        {/* Order Summary */}
        <div className="max-w-[366px] w-full ml-auto lg:col-span-1">
          <div className="border border-[#e0e0e0] rounded-[18px] p-5 sticky top-4">
            {/* Order Details */}
            <div className="space-y-3 mb-6">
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

            {/* Checkout Button */}
            <Link href={'/checkout'}>
              <button className="cursor-pointer w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
                {t("Оформить заказ")}
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
