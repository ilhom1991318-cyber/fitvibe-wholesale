"use client";
import React, { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { Post } from "@/types/posts";
// Type for API response category
interface ApiCategory {
  id: number;
  name: string;
  name_uz?: string;
  name_ru?: string;
  name_en?: string;
  slug?: string;
  type?: number;
  file?: {
    path: string;
    thumbnails?: {
      small?: {
        src: string;
      };
    };
  };
}
import { Calendar, ChevronRight } from "lucide-react";
import Image from "next/image";
import get from "lodash/get";
import api from "@/lib/api/axios";
import { useCategories } from "@/context/categories-context";
import FooterMobile from "@/components/footer/footer-mobile";
import CategoriesSidebar from "@/components/CategoriesSidebar";
import HeaderMobile from "@/components/header/header-mobile";

const BlogsPage = () => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const { categories, loading: categoryLoading } = useCategories();
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({
    current_page: 1,
    last_page: 1,
    total: 0
  });

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const url = `/posts?include=file,translate,category&_l=${locale}&page=1&per_page=12`;
        const response = await api.get(url);
        setPosts(response.data.data || []);
        setMeta({
          current_page: response.data?.current_page || 1,
          last_page: response.data?.last_page || 1,
          total: response.data?.total || 0
        });
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [locale]);

  useEffect(() => {
    if (page > 1) {
      const fetchMorePosts = async () => {
        setLoading(true);
        try {
          const url = `/posts?include=file,translate,category&_l=${locale}&page=${page}&per_page=12`;
          const response = await api.get(url);
          setPosts(prev => [...prev, ...(response.data.data || [])]);
          setMeta({
            current_page: response.data?.current_page || 1,
            last_page: response.data?.last_page || 1,
            total: response.data?.total || 0
          });
        } catch (error) {
          console.error("Error fetching more posts:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchMorePosts();
    }
  }, [page, locale]);

  // Mobile detection effect
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1100);
    };

    // Check on mount
    checkMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  const getCategoryName = (category: ApiCategory) => {
    switch (locale) {
      case 'uz': return category.name_uz;
      case 'ru': return category.name_ru;
      case 'en': return category.name_en;
      default: return category.name_ru;
    }
  };



  const handlePostClick = (slug: string) => {
    router.push(`/blog/${slug}`);
  };

  return (
    <div>
      <HeaderMobile />
      {isMobile && (
          <CategoriesSidebar
              categories={categories}
              isMobile={true}
          />
      )}
      <div className="container !py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Aside - Categories */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-[180px]">
              <div className="rounded-[10px] py-[30px] px-[20px] bg-gray-100">
                <h3 className="px-3 text-lg font-bold text-[#1a1a1a] mb-6">{t("Categories")}</h3>

                {categoryLoading ? (
                    <div className="space-y-4">
                      {[...Array(5)].map((_, i) => (
                          <div key={i} className="flex items-center gap-3 p-3">
                            <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse"></div>
                            <div className="h-4 bg-gray-300 rounded animate-pulse flex-1"></div>
                          </div>
                      ))}
                    </div>
                ) : (
                    <CategoriesSidebar
                        categories={categories}
                        isMobile={false}
                    />
                )}
              </div>
            </div>
          </aside>

          {/* Main Content - Posts Grid */}
          <main className="lg:col-span-3">
            {/* Mobile Categories Dropdown */}

            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-2">
                {t("All Blog Posts")}
              </h1>
              <p className="text-gray-600">
                {meta.total} {t("posts found")}
              </p>
            </div>

            {posts.length > 0 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            onClick={() => handlePostClick(post.slug)}
                            className="bg-white border border-[#d8d8d8] rounded-[18px] overflow-hidden cursor-pointer transition-colors hover:border-[#ff385c] group h-full flex flex-col"
                        >
                          {/* Post Image */}
                          <div className="relative h-48 overflow-hidden">
                            {get(post, 'file.thumbnails.normal.src') ? (
                                <Image
                                    src={get(post, 'file.thumbnails.normal.src')}
                                    alt={get(post, 'translate.title', post.title)}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement;
                                      target.src = '/images/product-img.png';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                  <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                                  </svg>
                                </div>
                            )}
                          </div>

                          {/* Post Content */}
                          <div className="p-5 flex flex-col justify-between flex-grow">
                            <div>
                              {/* Post Meta */}
                              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                                <Calendar size={14} />
                                <span>{formatDate(post.created_at)}</span>
                              </div>

                              {/* Post Title */}
                              <h3 className="font-semibold text-base line-clamp-3 mb-3">
                                {get(post, 'translate.title', post.title)}
                              </h3>
                            </div>

                            {/* Read More */}
                            <button className="inline-flex items-center gap-2 text-[#ff385c] font-semibold hover:text-[#e62e4d] transition-colors text-sm">
                              {t("Read More")}
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m9 18 6-6-6-6"/>
                              </svg>
                            </button>
                          </div>
                        </article>
                    ))}
                  </div>
                  {loading && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-3">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="bg-white rounded-[10px] overflow-hidden shadow-sm">
                              <div className="h-48 bg-gray-300 animate-pulse"></div>
                              <div className="p-4 space-y-3">
                                <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-300 rounded animate-pulse w-3/4"></div>
                                <div className="h-3 bg-gray-300 rounded animate-pulse w-1/2"></div>
                              </div>
                            </div>
                        ))}
                      </div>
                  )}
                </>
            )}

            {!loading && (
                <>
                  {(meta.last_page > page) && (
                      <div className="flex items-center justify-center mt-8">
                        <button
                            onClick={() => setPage(Number(page) + 1)}
                            disabled={loading}
                            className="px-6 py-3 border border-gray-300 rounded-[25px] text-[16px] font-medium text-[#141721] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? t("Loading...") : t("Load more")}
                        </button>
                      </div>
                  )}
                </>
            )}
          </main>
        </div>
        <FooterMobile />
      </div>
    </div>
  );
};

export default BlogsPage;
