"use client";
import { useEffect, useState, useMemo } from "react";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSystem } from "@/context/system-context";
import CartItem from "./cart-item";
import helpers from "@/helpers";
import Link from "next/link";
import FooterMobile from "@/components/footer/footer-mobile";
import { cn } from "@/lib/utils";

export default function ShoppingCartPage() {
  const t = useTranslations("");
  const { system } = useSystem();
  const cartProducts = system.cart;

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalSale, setTotalSale] = useState(0);

  // Memoize grouped products to avoid recalculation
  const grouped = useMemo(() => {
    const grouped = [];
    const processedIds = new Set();

    cartProducts.forEach((item) => {
      if (processedIds.has(item.product_id)) return;

      if (item.with_recommended === 1 && item.product.recommended_products?.length > 0) {
        // This is a main product with recommended products
        const recommendedProductIds = item.product.recommended_products.map(rp => rp.product_id);

        // Find recommended products in cart
        const recommendedInCart = cartProducts.filter(cartItem =>
          recommendedProductIds.includes(cartItem.product_id)
        );

        // Show all recommended products regardless of cart status
        const allRecommendedProducts = item.product.recommended_products.map(recProduct => {
          const originalPrice = Number(recProduct.product.price);
          const discountPercent = Number(recProduct.discount_percent);
          const discountedPrice = originalPrice - (originalPrice * discountPercent / 100);

          return {
            product_id: recProduct.product_id,
            quantity: 1,
            with_recommended: 0,
            product: {
              ...recProduct.product,
              price: discountedPrice.toString(), // Apply discount to price
              original_price: originalPrice.toString(), // Keep original price for reference
              recommended_products: null
            },
            discount_percent: recProduct.discount_percent
          };
        });

        // Group main product with its recommended products
        const group = {
          type: 'group',
          mainProduct: item,
          recommendedProducts: allRecommendedProducts,
          allProducts: [item, ...allRecommendedProducts]
        };

        grouped.push(group);

        // Mark all products in this group as processed
        processedIds.add(item.product_id);
        recommendedInCart.forEach(rp => processedIds.add(rp.product_id));
      } else if (!processedIds.has(item.product_id)) {
        // This is a standalone product
        grouped.push({
          type: 'single',
          product: item
        });
        processedIds.add(item.product_id);
      }
    });

    return grouped;
  }, [cartProducts]);

  useEffect(() => {
    let totalProducts = 0;
    let totalSale = 0;

    grouped.forEach((group) => {
      if (group.type === 'group') {
        // Calculate main product price
        const mainQuantity = group.mainProduct.quantity;
        const { price: mainPrice, salePrice: mainSalePrice } = helpers.calcProductPriceAndSalePrice(group.mainProduct);
        totalProducts += mainPrice * mainQuantity;
        totalSale += mainSalePrice * mainQuantity;

        // Calculate recommended products price
        group.recommendedProducts.forEach((recItem) => {
          const recQuantity = recItem.quantity;
          const originalPrice = Number(recItem.product.original_price);
          const discountedPrice = Number(recItem.product.price);
          const discountAmount = originalPrice - discountedPrice;

          totalProducts += originalPrice * recQuantity;
          totalSale += discountAmount * recQuantity;
        });
      } else {
        // Single product calculation
        const quantity = group.product.quantity;
        const { price, salePrice } = helpers.calcProductPriceAndSalePrice(group.product);
        totalProducts += price * quantity;
        totalSale += salePrice * quantity;
      }
    });

    setTotalProducts(totalProducts);
    setTotalSale(totalSale);
  }, [grouped]);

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
            {grouped.map((group) => {
              if (group.type === 'group') {
                // Render grouped products (main + recommended)
                return (
                  <div key={`group-${group.mainProduct.product_id}`} className="border border-[#e0e0e0] rounded-lg p-4 bg-blue-50">
                    {/* Group Header */}
                    <div className="mb-4 pb-3 border-b border-blue-200">
                      <h3 className="text-lg font-semibold text-blue-800">
                        Комплект товаров ({group.allProducts.length} товара)
                      </h3>
                    </div>

                    {/* Main Product - with detach button */}
                    <div className="mb-4">
                      <div className="text-sm font-medium text-blue-700 mb-2">Основной товар:</div>
                      <CartItem item={group.mainProduct} showDetach={true} />
                    </div>

                    {/* Recommended Products - without detach button */}
                    {group.recommendedProducts.length > 0 && (
                      <div>
                        <div className="text-sm font-medium text-blue-700 mb-2">
                          Дополнительные товары ({group.recommendedProducts.length}):
                        </div>
                        <div className="space-y-3">
                          {group.recommendedProducts.map((recommendedItem) => (
                            <div key={recommendedItem.product_id} className="relative">
                              <CartItem item={recommendedItem} showDetach={false} />
                              {recommendedItem.discount_percent && (
                                <div className="absolute top-2 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs max-[1100px]:top-6 max-md:text-[10px] max-md:left-12 max-md:top-2">
                                  -{recommendedItem.discount_percent}%
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              } else {
                // Render single product - with detach button
                return <CartItem key={group.product.product_id} item={group.product} showDetach={true} />;
              }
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
