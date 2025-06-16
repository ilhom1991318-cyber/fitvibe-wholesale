"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, Heart, X, ArrowRight } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  selected: boolean;
  hasDiscount?: boolean;
  discountPercent?: number;
}

export default function ShoppingCartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "21 Century, Calcium magnesium Zinc + D3",
      price: 68899,
      quantity: 1,
      image: "/images/product-3.png",
      selected: true,
    },
    {
      id: 2,
      name: "21 Century, Calcium magnesium Zinc + D3",
      price: 68899,
      originalPrice: 78899,
      quantity: 1,
      image: "/images/product-3.png",
      selected: true,
      hasDiscount: true,
      discountPercent: 10,
    },
    {
      id: 3,
      name: "21 Century, Calcium magnesium Zinc + D3",
      price: 68899,
      quantity: 1,
      image: "/images/product-3.png",
      selected: false,
    },
  ]);

  const [promocode, setPromocode] = useState("");

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const toggleSelection = (id: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const selectedItems = cartItems.filter((item) => item.selected);
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = 15899;
  const discount = 10899;
  const total = subtotal + tax - discount;

  const freeShippingThreshold = 500000;
  const progressToFreeShipping = Math.min(
    (total / freeShippingThreshold) * 100,
    100
  );
  const remainingForFreeShipping = Math.max(freeShippingThreshold - total, 0);

  return (
    <div className="container !py-8">
      <h1 className="text-2xl font-bold text-[#1a1a1a] mb-8">
        Shopping Cart{" "}
        <span className="text-[#7d7d7d]">
          ({cartItems.length.toString().padStart(2, "0")})
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center p-4">
              {/* Checkbox */}
              <button
                onClick={() => toggleSelection(item.id)}
                className={`w-6 h-6 mr-[52px] rounded border-2 flex items-center justify-center ${
                  item.selected
                    ? "bg-[#ff4d6d] border-[#ff4d6d]"
                    : "border-[#e0e0e0] hover:border-[#ff4d6d]"
                }`}
              >
                {item.selected && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>

              {/* Product Image */}
              <div className="relative mr-5">
                <div className="w-[152px] h-[152px] border border-[#e0e0e0] rounded-lg p-2 flex items-center justify-center">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={152}
                    height={152}
                    className="object-contain"
                  />
                </div>
                {item.hasDiscount && (
                  <div className="absolute top-2 left-2 bg-[#0BA95A] text-white text-xs font-bold p-2 rounded-[8px]">
                    -{item.discountPercent}%
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <h3 className="font-semibold text-2xl text-[#000000] mb-5">
                  {item.name}
                </h3>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4">
                  <div className="p-2 flex items-center border-2 border-[#e0e0e0] rounded-full">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-1 font-medium min-w-[40px] text-center">
                      {item.quantity.toString().padStart(2, "0")}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center text-[#000] bg-[#f7f8f7] rounded-full cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <button className="p-2 text-[#323232] cursor-pointer bg-[#F7F8F7] rounded-full">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-[#323232] cursor-pointer bg-[#F7F8F7] rounded-full"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="text-right">
                {item.originalPrice && (
                  <div className="text-sm text-[#7d7d7d] line-through mb-1">
                    {item.originalPrice.toLocaleString()} so`m
                  </div>
                )}
                <div className="text-lg font-bold text-[#1a1a1a]">
                  {item.price.toLocaleString()} so`m
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="max-w-[366px] w-full ml-auto lg:col-span-1">
          <div className="border border-[#e0e0e0] rounded-[18px] p-5 sticky top-4">
            {/* Free Shipping Progress */}
            <div className="mb-5 p-2.5 bg-[#F7F8F7] rounded-[10px]">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="flex items-center gap-[5px] text-sm font-medium text-[#111111]">
                  <Image
                    src="/icons/delivery.svg"
                    alt="Delivery icon"
                    width={18}
                    height={18}
                  />
                  <span>Till free shipping</span>
                </span>
                <span className="text-sm font-bold">
                  <span className="text-[#FF385C]">
                    {remainingForFreeShipping.toLocaleString()}
                  </span>
                  /
                  <span className="text-[#111111]">
                    {freeShippingThreshold.toLocaleString()} UZS
                  </span>
                </span>
              </div>
              <div className="w-full h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF385C] transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                ></div>
              </div>
            </div>

            {/* Order Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-medium text-[#141721]">Umumiy:</span>
                <span className="font-bold text-[#ff4d6d] text-lg">
                  {subtotal.toLocaleString()} so`m
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-[#141721]">Tax:</span>
                <span className="text-[#000000]">
                  {tax.toLocaleString()} so`m
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-[#141721]">Discount:</span>
                <span className="text-[#000000]">
                  -{discount.toLocaleString()} so`m
                </span>
              </div>
            </div>

            {/* Promocode */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Promocode..."
                value={promocode}
                onChange={(e) => setPromocode(e.target.value)}
                className="w-full px-4 py-3 border border-[#e0e0e0] rounded-[50px] text-sm placeholder-[#7d7d7d] focus:outline-none focus:border-[#ff4d6d]"
              />
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
