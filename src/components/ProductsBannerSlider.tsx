"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { getBanners } from "@/lib/api/banners";
import { Banner } from "@/types/banners";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useRouter } from "@/i18n/navigation";
import get from "lodash/get";
import { useSystem } from "@/context/system-context";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const ProductsBannerSlider = () => {
  const locale = useLocale();
  const router = useRouter();
  const { system } = useSystem();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const shopId = get(system.selectedShop, 'id');
        const response = await getBanners(shopId);
        setBanners(response.data || []);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setBanners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, [system.selectedShop]);

  const getBannerImage = (banner: Banner) => {
    // Get the appropriate banner file based on locale
    let bannerFile = null;

    switch (locale) {
      case "ru":
        bannerFile = banner.file_ru || banner.file_en || banner.file_uz;
        break;
      case "uz":
        bannerFile = banner.file_uz || banner.file_en || banner.file_ru;
        break;
      default:
        bannerFile = banner.file_en || banner.file_ru || banner.file_uz;
    }

    if (!bannerFile) return null;

    // Get image source from thumbnails or direct file
    if (bannerFile.thumbnails?.normal?.src) {
      return bannerFile.thumbnails.normal.src;
    } else if (bannerFile.file) {
      return `${bannerFile.domain || ''}${bannerFile.folder || ''}${bannerFile.file}`;
    }

    return null;
  };

  const getBannerLink = (banner: Banner) => {
    switch (locale) {
      case "ru":
        return banner.link_ru || banner.link_en || banner.link_uz;
      case "uz":
        return banner.link_uz || banner.link_en || banner.link_ru;
      default:
        return banner.link_en || banner.link_ru || banner.link_uz;
    }
  };

  const handleBannerClick = (banner: Banner) => {
    const link = getBannerLink(banner);
    if (link) {
      // Check if it's an external link
      if (link.startsWith('http')) {
        window.open(link, '_blank');
      } else {
        router.push(link);
      }
    }
  };

  if (loading) {
    return (
      <div className='min-[1100px]:py-10'>
        <div className="w-full h-[200px] min-[1100px]:h-[400px] bg-gray-200 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  if (banners.length === 0) {
    return null;
  }

  return (
    <div className="w-full relative min-[1100px]:py-10 min-[1100px]:px-10">
      {/* Navigation Buttons */}
      <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
        <button className="swiper-button-prev-custom products-banner-slider-prev bg-white/80 hover:bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-200">
          ←
        </button>
      </div>
      <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
        <button className="swiper-button-next-custom products-banner-slider-next bg-white/80 hover:bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-200">
          →
        </button>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation={{
          nextEl: '.products-banner-slider-next',
          prevEl: '.products-banner-slider-prev',
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={banners.length > 1}
        className="products-banner-swiper rounded-lg"
      >
        {banners.map((banner) => {
          const imageSrc = getBannerImage(banner);
          const link = getBannerLink(banner);

          return (
            <SwiperSlide key={banner.id}>
              <div
                className={`rounded-lg relative w-full h-[200px] min-[1100px]:h-[400px] cursor-pointer ${link ? 'hover:opacity-95' : ''} transition-opacity duration-200`}
                onClick={() => handleBannerClick(banner)}
              >
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={`Banner ${banner.id}`}
                    fill
                    className="object-cover rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/images/hero-banner.png';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ProductsBannerSlider;
