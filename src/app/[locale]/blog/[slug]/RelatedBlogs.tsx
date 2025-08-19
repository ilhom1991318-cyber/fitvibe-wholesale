"use client";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Post } from "@/types/posts";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { Calendar } from "lucide-react";
import get from "lodash/get";
import api from "@/lib/api/axios";
import { useLocale } from "next-intl";

interface RelatedBlogsProps {
  currentPost: Post;
}

const RelatedBlogs: React.FC<RelatedBlogsProps> = ({ currentPost }) => {
  const t = useTranslations();
  const locale = useLocale();
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      if (!currentPost?.category?.id) {
        console.log("No category ID found for current post");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        console.log("Fetching related posts for category:", currentPost.category.id);

        const response = await api.get(
          `/posts?filter[category_id]=${currentPost.category.id}&include=file,translate,category&limit=15&_l=${locale}`
        );

        console.log("API response:", response.data);

        // Filter out current post
        const filteredPosts = response.data.data.filter(
          (post: Post) => post.id !== currentPost.id
        );

        console.log("Filtered posts:", filteredPosts);
        setRelatedPosts(filteredPosts);
      } catch (error) {
        console.error("Error fetching related posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedPosts();
  }, [currentPost, locale]);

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
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {t("Continue exploring")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (relatedPosts.length === 0) {
    console.log("No related posts found, returning null");
    return null;
  }

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
      <h2 className="font-bold text-[32px] leading-[100%] text-black max-[1100px]:text-base">
          {t("Continue exploring")}
        </h2>
      </div>

      {/* Blogs Slider */}
      <div className="relative overflow-hidden">
        <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-prev-custom related-blogs-slider-prev">
            ←
          </button>
        </div>
        <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
          <button className="swiper-button-next-custom related-blogs-slider-next">
            →
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          className={"w-full"}
          spaceBetween={20}
          slidesPerView={3}
          slidesPerGroup={1}
          navigation={{
            nextEl: ".related-blogs-slider-next",
            prevEl: ".related-blogs-slider-prev",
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
          {relatedPosts.map((post) => (
            <SwiperSlide key={post.id} className="!h-auto">
              <div className="h-full">
                <div className="bg-white border border-[#d8d8d8] rounded-[18px] max-[768px]:rounded-[10px] overflow-hidden cursor-pointer transition-colors hover:border-[#ff385c] h-full flex flex-col"
                     onClick={() => window.location.href = `/blog/${post.slug}`}>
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
                  <div className="p-5 flex flex-col justify-between flex-grow max-[768px]:p-2.5">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <Calendar size={14} />
                        <span>{formatDate(post.created_at)}</span>
                      </div>

                      <h3 className="product-title font-semibold text-base line-clamp-3 max-[768px]:text-[12px] max-md:leading-[1.5] mb-3">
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
    </div>
  );
};

export default RelatedBlogs;
