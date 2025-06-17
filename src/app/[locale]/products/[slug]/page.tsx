"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Share2, ShoppingBag, Minus, Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import RecentlyViewed from "../recently-viewed";

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const [selectedPotency, setSelectedPotency] = useState("5mg");
  const [selectedPackage, setSelectedPackage] = useState(0);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <section className="py-6">
      <div className="container">
        <div className="mb-7.5 flex flex-col md:flex-row gap-5">
          {/* Product Images Section */}
          <div className="w-[493px] shrink-0">
            <div className="relative border border-[#e0e0e0] rounded-lg p-4 mb-4">
              {/* Discount Badge */}
              <div className="absolute top-4 left-4 bg-[#00b050] text-white font-bold text-sm py-1 px-2 rounded-md z-10">
                -10%
              </div>

              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 p-2 z-10">
                <Heart className="w-6 h-6 text-[#9e9e9e] stroke-[1.5px]" />
              </button>

              {/* Share Button */}
              <button className="absolute top-16 right-4 p-2 z-10">
                <Share2 className="w-6 h-6 text-[#9e9e9e] stroke-[1.5px]" />
              </button>

              {/* Main Product Image */}
              <div className="flex justify-center">
                <Image
                  src="/images/product-img.png"
                  alt="California Gold Nutrition, LactoBif® 100 Probiotics"
                  width={493}
                  height={466}
                  className="h-[400px] object-contain"
                />
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-5">
              {[1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className={`border ${
                    index === 1 ? "border-[#ff4d6d]" : "border-[#e0e0e0]"
                  } rounded-lg p-2 flex items-center justify-center cursor-pointer`}
                >
                  <Image
                    src="/images/product-img.png"
                    alt={`Thumbnail ${index}`}
                    width={109}
                    height={109}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details Section */}
          <div className="md:w-[55%]">
            {/* Ratings */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-[#ff9017]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[#ff9017] font-medium">4.7</span>
              <span className="text-[#7d7d7d] text-sm">(171)</span>
            </div>

            {/* Product Title */}
            <h1 className="text-2xl font-semibold text-[#1a1a1a] leading-tight mb-2.5">
              California Gold Nutrition, LactoBif® 100 Probiotics, 100 Billion
              CFU, 30 Veggie Capsules
            </h1>

            {/* Categories */}
            <div className="flex flex-wrap gap-2.5 mb-[35px]">
              <span className="bg-[#f5f5f5] text-[#111111] px-[15px] py-2.5 text-base leading-[1] font-medium rounded-full">
                Trending
              </span>
              <span className="bg-[#f5f5f5] text-[#111111] px-[15px] py-2.5 text-base leading-[1] font-medium rounded-full">
                Supplements
              </span>
              <span className="bg-[#f5f5f5] text-[#111111] px-[15px] py-2.5 text-base leading-[1] font-medium rounded-full">
                Fatburners
              </span>
            </div>

            {/* Availability */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-[21px] leading-[1]">
                <span className="text-[#000000] font-bold">Availability:</span>
                <span className="text-[#0ba95a]">In stock</span>
                <span className="text-[#db4444]">/ Out of stock</span>
              </div>
            </div>

            {/* Potency */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2 text-[21px] leading-[1]">
                <span className="text-[#1a1a1a] font-bold">Potency:</span>
                <span className="text-[#1a1a1a]">5mg</span>
              </div>
              <div className="flex gap-3 text-2xl font-semibold text-[#000000]">
                <button
                  className={`px-7.5 py-[15px] rounded-[18px] border cursor-pointer ${
                    selectedPotency === "5mg"
                      ? "border-[#ff385c]"
                      : "border-[#e0e0e0]"
                  }`}
                  onClick={() => setSelectedPotency("5mg")}
                >
                  5mg
                </button>
                <button
                  className={`px-7.5 py-[15px] rounded-[18px] border cursor-pointer ${
                    selectedPotency === "10mg"
                      ? "border-[#ff385c]"
                      : "border-[#dcdcdc]"
                  }`}
                  onClick={() => setSelectedPotency("10mg")}
                >
                  10mg
                </button>
              </div>
            </div>

            {/* Package Quantity */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2 text-[21px] leading-[1]">
                <span className="text-[#1a1a1a] font-bold">
                  Package quantity:
                </span>
                <span className="text-[#1a1a1a]">30 count</span>
              </div>
              <div className="flex flex-wrap gap-3 text-2xl font-semibold text-[#000000]">
                {[0, 1, 2].map((index) => (
                  <button
                    key={index}
                    className={`px-7.5 py-[15px] rounded-[18px] border cursor-pointer ${
                      selectedPackage === index
                        ? "border-[#ff4d6d]"
                        : "border-[#e0e0e0]"
                    } min-w-[120px] text-center`}
                    onClick={() => setSelectedPackage(index)}
                  >
                    <div
                      className={`mb-2.5 ${
                        selectedPackage === index
                          ? "text-[#1a1a1a]"
                          : "text-[#1a1a1a]"
                      }`}
                    >
                      30 Count
                    </div>
                    <div
                      className={`text-[18px] leading-[1.5] font-medium text-[#ff385c] ${
                        selectedPackage === index
                          ? "text-[#ff4d6d]"
                          : "text-[#7d7d7d]"
                      }`}
                    >
                      432,046 UZS
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price and Actions Section */}
          <div className="md:w-[30%] md:border-l md:pl-8 md:ml-[-30px] md:border-[#e0e0e0]">
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-[#1a1a1a] font-medium mb-1">Price:</div>
                <div className="flex items-center gap-2">
                  <span className="text-[#7d7d7d] line-through">68,899</span>
                  <span className="text-[#00b050] text-2xl font-bold">
                    68,899 so`m
                  </span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center border border-[#e0e0e0] rounded-full w-full">
                <button
                  className="w-12 h-12 flex items-center justify-center text-[#7d7d7d]"
                  onClick={decrementQuantity}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="flex-1 text-center font-medium">
                  {quantity.toString().padStart(2, "0")}
                </div>
                <button
                  className="w-12 h-12 flex items-center justify-center text-[#7d7d7d]"
                  onClick={incrementQuantity}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button className="bg-[#ff4d6d] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
                <ShoppingBag className="w-5 h-5" />
                Add to cart
              </button>

              {/* Checkout Button */}
              <button className="border border-[#e0e0e0] hover:bg-[#f5f5f5] text-[#1a1a1a] font-medium py-3 px-6 rounded-full transition-colors">
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>

        <div className="mb-7.5">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="mb-5 py-4 px-[19px] bg-[#F7F8F7] items-center">
                Products Overview
              </AccordionTrigger>
              <AccordionContent className="p-[30px] border border-[#DCDCDC] rounded-[10px]">
                <div className="">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-[#1a1a1a] mb-4">
                        Description
                      </h3>
                      <ul className="space-y-2 text-sm text-[#1a1a1a]">
                        <li>• Fall Asleep Faster, Stay Asleep Longer</li>
                        <li>• 10 mg*</li>
                        <li>• Wake Up Refreshed</li>
                        <li>• 100% Drug-Free</li>
                        <li>• Dietary Supplement</li>
                        <li>• Other Natural Flavors</li>
                        <li>• Quality Ingredients You Can Trust</li>
                        <li>• Non-Habit Forming</li>
                        <li>• No Artificial Flavors</li>
                        <li>• No Artificial Sweeteners</li>
                        <li>• No Synthetic Dyes</li>
                        <li>• Non-GMO</li>
                        <li>• Vegetarian & Gelatin-Free</li>
                        <li>• #1 Drug-Free Sleep Aid Brand*</li>
                      </ul>

                      <h3 className="font-bold text-[#1a1a1a] mt-8 mb-4">
                        Warnings
                      </h3>
                      <p className="text-sm text-[#1a1a1a] leading-relaxed">
                        Not intended for individuals under the age of 18. Not
                        intended to treat insomnia or other sleep disorders.
                        Consult a physician before using if taking medication,
                        have any medical condition, are pregnant or lactating,
                        or have an autoimmune condition or depressive disorder.
                        Melatonin may cause drowsiness; do not take when
                        driving, operating machinery, or consuming alcohol. If
                        adverse reactions occur, discontinue use. For occasional
                        short-term use only. Use as directed and do not exceed
                        suggested use. This product should never substitute
                        healthy sleep practices. To ensure labeled potency and
                        quality through the expiration date in accordance with
                        federal regulations, this product is manufactured with
                        higher dietary ingredient levels than the indicated
                        Amount Per Serving.
                      </p>
                      <p className="text-sm text-[#1a1a1a] mt-4">
                        Keep out of reach of children. Store in a cool, dry
                        place.
                      </p>
                      <p className="text-sm text-[#1a1a1a] mt-4">
                        Individual results may vary.
                      </p>
                      <p className="text-sm text-[#1a1a1a] mt-4">
                        Do not use if safety seal is damaged or missing.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-[#1a1a1a] mb-4">
                        Sleep better tonight, rest assured
                      </h3>
                      <ul className="space-y-3 text-sm text-[#1a1a1a]">
                        <li>
                          • Melatonin is naturally produced in the body to help
                          establish normal sleep patterns.
                        </li>
                        <li>
                          • Factors like stress and screen time before bed can
                          interrupt melatonin production and disrupt your sleep.
                        </li>
                        <li>
                          • This product is helpful for occasional
                          sleeplessness.
                        </li>
                        <li>• *Per 2 gummies</li>
                        <li>
                          • *Nielsen xAOC, 52 weeks ending 11/23/2024, Sleep Aid
                          Supplements
                        </li>
                      </ul>

                      <h3 className="font-bold text-[#1a1a1a] mt-8 mb-4">
                        Disclaimer
                      </h3>
                      <p className="text-sm text-[#1a1a1a] leading-relaxed">
                        While iHerb strives to ensure the accuracy of its
                        product images and information, some manufacturing
                        changes to packaging and/or ingredients may be pending
                        update on our site. Although items may occasionally ship
                        with alternate packaging, freshness is always
                        guaranteed. We recommend that you read labels, warnings
                        and directions of all products before use and not rely
                        solely on the information provided by iHerb.
                      </p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-12 mb-7.5 border-t border-[#e0e0e0] pt-8">
          <h2 className="text-xl font-bold text-[#1a1a1a] mb-6">
            Customer reviews
          </h2>

          <div className="flex gap-8 items-start">
            {/* Rating Summary */}
            <div className="max-w-[365px] p-5 w-full shrink-0 border border-[#DCDCDC] rounded-[10px]">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-[#1a1a1a]">4.7</span>
                <span className="text-[#7d7d7d] text-sm">(106)</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-5 h-5 text-[#ff9017]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Rating Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#1a1a1a] w-12">5 stars</span>
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div className="bg-[#ff4d6d] h-full w-[85%]"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#1a1a1a] w-12">4 stars</span>
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div className="bg-[#ff4d6d] h-full w-[10%]"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#1a1a1a] w-12">3 stars</span>
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div className="bg-[#ff4d6d] h-full w-[3%]"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#1a1a1a] w-12">2 stars</span>
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div className="bg-[#ff4d6d] h-full w-[1%]"></div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#1a1a1a] w-12">1 star</span>
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div className="bg-[#ff4d6d] h-full w-[1%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-6 grow">
              {/* Review 1 */}
              <div className="border border-[#e0e0e0] rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#ff4d6d] flex items-center justify-center text-white font-bold text-sm">
                    F
                  </div>
                  <span className="text-[#1a1a1a] font-medium">
                    FitVibe customer
                  </span>
                </div>
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-4 h-4 text-[#ff9017]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#1a1a1a]">
                  I`ve recently started using FitVibe for all my nutrition
                  supplement needs, and overall, it`s been a very positive
                  experience.
                </p>
              </div>

              {/* Review 2 */}
              <div className="border border-[#e0e0e0] rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#00b050] flex items-center justify-center text-white font-bold text-sm">
                    F
                  </div>
                  <span className="text-[#1a1a1a] font-medium">
                    FitVibe customer
                  </span>
                </div>
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-4 h-4 text-[#ff9017]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#1a1a1a]">
                  I`ve recently started using FitVibe for all my nutrition
                  supplement needs, and overall, it`s been a very positive
                  experience.
                </p>
              </div>

              {/* Review 3 */}
              <div className="border border-[#e0e0e0] rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#8b5cf6] flex items-center justify-center text-white font-bold text-sm">
                    F
                  </div>
                  <span className="text-[#1a1a1a] font-medium">
                    FitVibe customer
                  </span>
                </div>
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-4 h-4 text-[#ff9017]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#1a1a1a]">
                  I`ve recently started using FitVibe for all my nutrition
                  supplement needs, and overall, it`s been a very positive
                  experience.
                </p>
              </div>

              {/* See All Reviews Button */}
              <div className="flex justify-center pt-4">
                <button className="text-sm text-[#7d7d7d] border border-[#e0e0e0] rounded-full px-6 py-2 hover:bg-[#f5f5f5] transition-colors">
                  See all 106 reviews
                </button>
              </div>
            </div>
          </div>
        </div>

        <RecentlyViewed />
      </div>
    </section>
  );
}
