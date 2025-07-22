"use client";
import { useEffect, useState } from "react";
import { ArrowRight, ShoppingCart, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSystem } from "@/context/system-context";
import CartItem from "./cart-item";
import helpers from "@/helpers";
import Link from "next/link";
import FooterMobile from "@/components/footer/footer-mobile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ShoppingCartPage() {
  const t = useTranslations("");
  const { system } = useSystem();
  const cartProducts = system.cart;

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalSale, setTotalSale] = useState(0);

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

  return (
    <div>
      <div className="min-[1100px]:hidden px-6 py-[22px] flex items-center gap-2.5 bg-primary">
        <ShoppingCart size={20} className="text-white" />
        <h1 className="font-bold text-white text-base">
          {t("Shopping Cart")}{" "}
          {cartProducts.length > 0 && (
            <span>({cartProducts.length.toString().padStart(2, "0")})</span>
          )}
        </h1>
        {/*<Button*/}
        {/*  variant="outline"*/}
        {/*  className="ml-auto bg-primary text-white text-sm rounded-[52px]"*/}
        {/*>*/}
        {/*  <X className="!size-[21px]" size={21} />*/}
        {/*  Empty cart*/}
        {/*</Button>*/}
      </div>
      <div className="container !py-8 max-[1100px]:!py-2.5">
        <h1 className="text-2xl font-bold text-[#1a1a1a] mb-8 max-[1100px]:hidden">
          {t("Shopping Cart")}
          {cartProducts.length > 0 && (
            <span className="text-[#7d7d7d] ml-[5px]">
              ({cartProducts.length.toString().padStart(2, "0")})
            </span>
          )}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts
              .sort((a, b) => a.product_id - b.product_id)
              .map((item) => {
                return <CartItem key={item.product_id} item={item} />;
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

          {/* Order Summary */}
          <div
            className={cn(
              "max-w-[366px] w-full ml-auto lg:col-span-1",
              "max-lg:max-w-full"
            )}
          >
            <div className="border border-[#e0e0e0] rounded-[18px] p-5 sticky top-4">
              {/* Order Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-[#141721] max-md:text-sm">
                    {t("Товары")}:
                  </span>
                  <span className="font-bold text-[#ff4d6d] text-lg max-md:text-base">
                    {helpers.convertToReadable(totalProducts)} сум
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-[#141721] max-md:text-sm">
                    {t("Скидка")}:
                  </span>
                  <span className="text-[#000000] max-md:text-sm">
                    {helpers.convertToReadable(totalSale)} сум
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-[#141721] max-md:text-sm">
                    {t("Всего")}:
                  </span>
                  <span className="text-[#000000] max-md:text-sm">
                    {helpers.convertToReadable(totalProducts - totalSale)} сум
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href={"/checkout"}>
                <button className="cursor-pointer w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
                  {t("Оформить заказ")}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
        <FooterMobile />
      </div>
    </div>
  );
}
