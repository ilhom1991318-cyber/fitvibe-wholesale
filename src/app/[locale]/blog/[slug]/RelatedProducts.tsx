"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Product } from "@/types/products";
import ProductCard from "@/app/[locale]/products/components/product-card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

interface RelatedProductsProps {
  products: Product[];
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ products }) => {
  const t = useTranslations();

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-[32px] leading-[100%] text-black max-[1100px]:text-base">
          {t("Products featured in the article")}
        </h2>
      </div>

      {/* Products Slider */}
      <div className="relative">
        <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-prev-custom related-products-slider-prev">
            ←
          </button>
        </div>
        <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-next-custom related-products-slider-next">
            →
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          className={"products-slider"}
          spaceBetween={20}
          slidesPerView={4}
          slidesPerGroup={2}
          navigation={{
            nextEl: ".related-products-slider-next",
            prevEl: ".related-products-slider-prev",
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 2,
            },
            1340: {
              slidesPerView: 3,
            },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard item={product} className="h-full" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default RelatedProducts;
