"use client";

import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { getBanners } from "@/lib/api/banners";
import { Banner, BannerFile } from "@/types/banners";
import Autoplay from "embla-carousel-autoplay";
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
  <div className="p-3 pl-7">
    <Skeleton className="w-full h-[622px] rounded-3xl max-md:h-[200px]" />
  </div>
);

const HeroSection = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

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
    getBanners()
      .then((res) => setBanners(res.data))
      .catch((err) => {
        console.error(err);
        setError(t("Failed to load banners"));
      })
      .finally(() => setLoading(false));
  }, [t]);

  useEffect(() => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };
    const onReInit = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };
    api.on("select", onSelect);
    api.on("reInit", onReInit);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onReInit);
    };
  }, [api]);

  const isMobile = windowWidth < 768;

  if (loading) {
    return (
      <section className="relative">
        <Carousel className="w-full">
          <CarouselPrevious className="size-18 [&_svg]:!size-8 translate-x-20 z-20 cursor-pointer max-[1100px]:hidden" />
          <CarouselContent>
            {Array.from({ length: 3 }).map((_, idx) => (
              <CarouselItem key={idx} className="pl-0">
                <SkeletonBanner />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselNext className="size-18 [&_svg]:!size-8 -translate-x-20 z-20 cursor-pointer max-[1100px]:hidden" />
        </Carousel>
        <div className="absolute bottom-[54px] left-[50%] translate-x-[-50%] flex justify-center mt-4 space-x-2 max-md:bottom-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <span
              key={idx}
              className={cn(
                "w-3 h-3 rounded-full transition-colors border max-md:size-2.5",
                idx === 0
                  ? "bg-[#ff385c] border-[#f385c]"
                  : "bg-white border-[#d5d5d5]"
              )}
            />
          ))}
        </div>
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
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        {banners.length > 1 && (
          <CarouselPrevious
            className="size-18 [&_svg]:!size-8 translate-x-20 z-20 cursor-pointer max-[1100px]:hidden"
            onClick={() => {
              api?.scrollPrev();
            }}
          />
        )}
        <CarouselContent>
          {banners.map((banner, index) => {
            const imgSrc = getBannerImage(banner, locale, isMobile);
            const bannerLink = getBannerLink(banner, locale);
            return (
              <CarouselItem key={banner.id} className="pl-0 relative">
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
              </CarouselItem>
            );
          })}
        </CarouselContent>
        {banners.length > 1 && (
          <CarouselNext
            className="size-18 [&_svg]:!size-8 -translate-x-20 z-20 cursor-pointer max-[1100px]:hidden"
            onClick={() => {
              api?.scrollNext();
            }}
          />
        )}
      </Carousel>

      {/* Pagination Dots */}
      <div className="absolute bottom-[54px] left-[50%] translate-x-[-50%] flex justify-center mt-4 space-x-2 max-md:bottom-4">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-colors border max-[1100px]:size-2.5",
              selectedIndex === index
                ? "bg-[#ff385c] border-[#f385c]"
                : "bg-white border-[#d5d5d5]"
            )}
            aria-label={`Go to banner ${index + 1}`}
            type="button"
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
