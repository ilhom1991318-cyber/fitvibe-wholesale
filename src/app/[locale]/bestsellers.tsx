"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import CategoryFilter from "./categories";
import ProductCard from "./products/components/product-card";
import { useLocale, useTranslations } from "next-intl";
import { useSystem } from "@/context/system-context";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { cn } from "@/lib/utils";

const Bestsellers = ({ shop_id }: { shop_id?: string | number }) => {
  const t = useTranslations("");
  const { system } = useSystem();
  const parent_categories = system.parent_categories;
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [products, setProducts] = useState([]);
  const locale = useLocale();

  const loadProducts = () => {
    const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/products?sort=bestsellers&categories=${activeCategory}&include=file,translate&is_wholesale=1&_f=json&_l=${locale}&_t=${Date.now()}`;
    const url = shop_id ? `${baseUrl}&shop_id=${shop_id}` : baseUrl;

    axios
      .get(url)
      .then(({ data }) => {
        const items = data.data;
        const arr = items.filter(i => Number(i.quantity > 0))
        setProducts(arr);
      })
      .catch((error) => {});
  };

  useEffect(() => {
    if (activeCategory) {
      loadProducts();
    }
  }, [activeCategory]);

  return (
    <section className="bg-[#f7f8f7] overflow-hidden">
      <div className="pt-[55px] pb-[80px] max-[1100px]:py-5">
        <div
          className={cn(
            "container !mb-[35px]",
            "max-[1100px]:!mb-[15px] max-md:!px-0"
          )}
        >
          <div className="flex justify-between items-center mb-[30px] max-md:px-5">
            <h2
              className={cn(
                "font-bold text-[32px] leading-[100%] text-black",
                "max-[1100px]:text-base"
              )}
            >
              {t("Bestsellers")}
            </h2>
            <Link
              href={`/products?sort=bestsellers&filter[category_id]=${activeCategory}`}
              className="flex items-center gap-[5px] text-[#FF385C] text-[21px] font-semibold"
            >
              <span className="max-[1100px]:hidden">{t("See all")}</span>
              <FaArrowRightLong />
            </Link>
          </div>

          <CategoryFilter
            items={parent_categories}
            {...{ activeCategory, setActiveCategory, shop_id }}
          />
        </div>
        <div className="container">
          <div className="relative">
            <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
              <button className="swiper-button-prev-custom bestsellers-slider-prev">
                ←
              </button>
            </div>
            <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
              <button className="swiper-button-next-custom bestsellers-slider-next">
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
                nextEl: ".bestsellers-slider-next",
                prevEl: ".bestsellers-slider-prev",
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
              {products.map((item, ind) => {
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

export default Bestsellers;
