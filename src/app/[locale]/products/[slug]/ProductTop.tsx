import React, { useState } from "react";
// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import Image from "next/image";
import { Heart, Share2, ShoppingBag, Minus, Plus } from "lucide-react";
import { Product } from "@/types/products";
import { get } from "lodash";
import ProductTopSkeleton from "./ProductTop.skeleton";

interface IProps {
  loading: boolean;
  productData: Product | null;
}

const ProductTop = (props: IProps) => {
  const { loading, productData } = props;

  const [quantity, setQuantity] = useState(1);
  const [selectedPotency, setSelectedPotency] = useState("5mg");
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [activeThumb, setActiveThumb] = useState(0); // <-- add this

  if (loading) {
    return <ProductTopSkeleton />;
  }

  const images =
    productData?.files &&
    productData.files.length > 0 &&
    productData.files.map((file) => ({
      src: file.thumbnails?.normal?.src || "/images/product-img.png",
      alt: productData.name,
    }));

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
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

          {/* Main Product Image Carousel */}
          <div className="flex justify-center">
            {!loading && images && (
              <Swiper
                className="w-full"
                thumbs={{ swiper: thumbsSwiper }}
                modules={[Navigation, Thumbs]}
                onSlideChange={(swiper) => setActiveThumb(swiper.activeIndex)} // <-- track active
              >
                {images.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={493}
                      height={466}
                      className="h-[400px] object-contain"
                      priority={idx === 0}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>

        {/* Thumbnail Images Carousel */}
        <div className="flex gap-5">
          {!loading && images && (
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={20}
              slidesPerView={4}
              watchSlidesProgress={true}
              modules={[Thumbs]}
              className="w-full"
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div
                    className={`border ${
                      activeThumb === idx
                        ? "border-[#ff4d6d]"
                        : "border-[#e0e0e0]"
                    } rounded-lg p-2 flex items-center justify-center cursor-pointer`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={109}
                      height={109}
                      className="object-contain"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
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
          {get(productData, "name")}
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
            <span className="text-[#1a1a1a] font-bold">Package quantity:</span>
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
                {get(productData, "price")} so`m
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
  );
};

export default ProductTop;
