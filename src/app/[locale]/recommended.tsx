"use client";
import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import ProductCard from "./products/components/product-card";
import { useTranslations } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { cn } from "@/lib/utils";

const Recommended = ({ items }) => {
  const t = useTranslations("");

  return (
    <section>
      <div className="pt-[55px] pb-[80px] max-[1100px]:py-5">
        <div className={cn("container !mb-[35px]", "max-[1100px]:!mb-[15px]")}>
          <div className={"flex justify-between items-center"}>
            <h2
              className={cn(
                "font-bold text-[32px] leading-[100%] text-black",
                "max-[1100px]:text-base"
              )}
            >
              {t("Рекомендовано для вас")}
            </h2>
            <Link
              href="/products?sort=recommended"
              className="flex items-center gap-[5px] text-[#FF385C] text-[21px] font-semibold"
            >
              <span className="max-[1100px]:hidden">{t("See all")}</span>
              <FaArrowRightLong className="max-[1100px]:size-6" />
            </Link>
          </div>
        </div>
        <div className="container">
          <div className="relative">
            <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
              <button className="swiper-button-prev-custom recommended-slider-prev">
                ←
              </button>
            </div>
            <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
              <button className="swiper-button-next-custom recommended-slider-next">
                →
              </button>
            </div>

            <Swiper
              modules={[Navigation]}
              className={"products-slider"}
              spaceBetween={20}
              slidesPerView={5}
              slidesPerGroup={2}
              navigation={{
                nextEl: ".recommended-slider-next",
                prevEl: ".recommended-slider-prev",
              }}
              breakpoints={{
                320: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                992: {
                  slidesPerView: 5,
                },
              }}
            >
              {items.map((item, ind) => {
                return (
                  <SwiperSlide key={ind}>
                    <ProductCard item={item} className="" />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recommended;
