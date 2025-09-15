"use client";

import React, { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { getBanners } from "@/lib/api/banners";
import { getSettingBySlug } from "@/lib/api/settings";
import { Banner, BannerFile } from "@/types/banners";
import { useTranslations } from "next-intl";
import { get } from "lodash";
import Link from "next/link";


const getBannerImage = (banner: Banner, locale: string, isMobile: boolean) => {
  // Use mobile file for screens less than 768px

  const fileKey = isMobile ? `mobile_file_${locale}` : `file_${locale}`;

  let file: BannerFile | null | undefined = get(banner, fileKey);

  // Fallback logic
  if (!file) {
    const fallbackPrefix = isMobile ? "mobile_file_" : "file_";
    file =
      get(banner, `${fallbackPrefix}ru`) ||
      get(banner, `${fallbackPrefix}en`) ||
      get(banner, `${fallbackPrefix}uz`);
  }

  if (file?.domain && file?.folder && file?.file)
    return `${file.domain}${file.folder}${file.file}`;
  return "";
};

const getBannerLink = (banner: Banner, locale: string) => {
  return (
    get(banner, `link_${locale}`) ||
    get(banner, "link_ru") ||
    get(banner, "link_en") ||
    get(banner, "link_uz")
  );
};

const SkeletonBanner = () => (
  <div className="">
    <Skeleton className="w-full h-[622px] max-md:h-[200px]" />
  </div>
);

const HeroSection = ({ shop_id   }: { shop_id?: string | number }) => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const [autoplayDelay, setAutoplayDelay] = useState(5000); // Default 5 seconds

  const params = useParams();
  const locale = typeof params?.locale === "string" ? params.locale : "ru";
  const t = useTranslations();

  // Track window width for mobile detection
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize(); // Set initial width
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setLoading(true);

    // Fetch autoplay delay setting
    getSettingBySlug('banner-autoplay', locale)
      .then((setting) => {
        if (setting && setting.value) {
          const delay = parseInt(setting.value);
          if (!isNaN(delay) && delay > 0) {
            setAutoplayDelay(delay);
          }
        }
      })
      .catch((err) => {
        console.error('Error fetching autoplay setting:', err);
      });

    // Fetch banners
    getBanners(shop_id)
      .then((res) => setBanners(res.data))
      .catch((err) => {
        console.error(err);
        setError(t("Failed to load banners"));
      })
      .finally(() => setLoading(false));
  }, [t, shop_id]);

  const isMobile = windowWidth < 768;

  if (loading) {
    return (
      <section className="relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          className="w-full"
          loop={true}
          autoplay={{
            delay: autoplayDelay,
            disableOnInteraction: false,
          }}
        >
          {Array.from({ length: 3 }).map((_, idx) => (
            <SwiperSlide key={idx}>
              <SkeletonBanner />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    );
  }

  if (error) {
    return (
      <section className="h-[622px] flex items-center justify-center max-md:h-[200px]">
        <span>{error}</span>
      </section>
    );
  }

  if (!banners.length) {
    return (
      <section className="h-[622px] flex items-center justify-center">
        <span>{t("No banners found")}</span>
      </section>
    );
  }

  return (
    <section className="relative">
        <div className="absolute top-1/2 left-20 z-10 -translate-y-1/2 max-[1100px]:hidden">
            <button className="swiper-button-prev-custom banner-slider-prev">
                ←
            </button>
        </div>
        <div className="absolute top-1/2 right-20 z-10 -translate-y-1/2 max-[1100px]:hidden">
            <button className="swiper-button-next-custom banner-slider-next">
                →
            </button>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          className="w-full"
          loop={banners.length > 1}
          autoplay={{
            delay: autoplayDelay,
            disableOnInteraction: false,
          }}
          navigation={{
              nextEl: ".banner-slider-next",
              prevEl: ".banner-slider-prev",
          }}
          pagination={{
            el: ".banner-pagination",
            clickable: true,
            bulletClass: "swiper-pagination-bullet",
            bulletActiveClass: "swiper-pagination-bullet-active",
          }}
        >
        {banners.map((banner, index) => {
          const imgSrc = getBannerImage(banner, locale, isMobile);
          const bannerLink = getBannerLink(banner, locale);
          return (
            <SwiperSlide key={banner.id}>
              {bannerLink ? (
                <Link href={bannerLink} className="block w-full h-full">
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={`Banner ${index + 1}`}
                      width={1920}
                      height={622}
                      className="w-full h-[622px] object-cover max-md:h-[200px]"
                      priority={index === 0}
                      quality={100}
                    />
                  ) : (
                    <div className="w-full h-[622px] bg-gray-200 flex items-center justify-center">
                      {t("No image")}
                    </div>
                  )}
                </Link>
              ) : (
                <>
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={`Banner ${index + 1}`}
                      width={1920}
                      height={622}
                      className="w-full h-[622px] object-cover max-md:h-[200px]"
                      priority={index === 0}
                      quality={100}
                    />
                  ) : (
                    <div className="w-full h-[622px] bg-gray-200 flex items-center justify-center">
                      {t("No image")}
                    </div>
                  )}
                </>
              )}
            </SwiperSlide>
          );
          })}
        </Swiper>

        {/* Pagination */}
        <div className="banner-pagination"></div>
      </section>
    );
};

export default HeroSection;
