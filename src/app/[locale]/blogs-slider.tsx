"use client";
import React, { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { getPostsWithoutPagination } from "@/lib/api/posts";
import { Post } from "@/types/posts";
import { Calendar } from "lucide-react";
import Image from "next/image";
import get from "lodash/get";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const BlogsSlider = () => {
  const t = useTranslations("");
  const locale = useLocale();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPostsWithoutPagination({
          sort: "-id",
          include: 'file,translate,category',
          _l: locale
        });
        setPosts(data || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [locale]);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return '';
      }
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (error) {
      console.error("Error formatting date:", error);
      return '';
    }
  };

  if (loading) {
    return (
      <div className="container !py-16">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{
            borderColor: "var(--third-color)",
            borderTopColor: "transparent",
          }}></div>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="container">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">
          {t("Latest Articles")}
        </h2>
        <p className="text-[#7d7d7d] max-w-2xl mx-auto">
          {t("Stay updated with our latest health and wellness tips, product reviews, and industry insights")}
        </p>
      </div>

      <div className="relative pb-[50px]">
        <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-prev-custom blogs-slider-prev">
            ←
          </button>
        </div>
        <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-next-custom blogs-slider-next">
            →
          </button>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={4}
          navigation={{
            nextEl: '.blogs-slider-next',
            prevEl: '.blogs-slider-prev',
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={posts.length > 1}
          className="blogs-swiper"
          breakpoints={{
            320: {
              slidesPerView: 1.2,
            },
            768: {
              slidesPerView: 3,
            },
            992: {
              slidesPerView: 4,
            },
          }}
        >
          {posts.map((post) => (
                        <SwiperSlide key={post.id}>
              <div className="h-full">
                <div className="bg-white border border-[#d8d8d8] rounded-[18px] overflow-hidden cursor-pointer transition-colors hover:border-[#ff385c] h-full flex flex-col"
                     onClick={() => router.push(`/blog/${post.slug}`)}>
                  {/* Image */}
                  <div className="relative h-48">
                    <Image
                      src={get(post, 'file.thumbnails.low.src', '/images/product-img.png')}
                      alt={get(post, 'translate.title', post.title)}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/images/product-img.png';
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <Calendar size={14} />
                        <span>{formatDate(post.created_at)}</span>
                      </div>

                      <h3 className="font-semibold text-base line-clamp-3 mb-3">
                        {get(post, 'translate.title', post.title)}
                      </h3>
                    </div>

                    <button className="inline-flex items-center gap-2 text-[#ff385c] font-semibold hover:text-[#e62e4d] transition-colors text-sm">
                      {t("Read More")}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BlogsSlider;
