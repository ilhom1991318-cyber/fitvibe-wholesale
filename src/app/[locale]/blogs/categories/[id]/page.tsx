"use client";
import React, { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { Post } from "@/types/posts";
import { Category } from "@/lib/api/categories";
import { Calendar, ChevronRight, ChevronLeft } from "lucide-react";
import Image from "next/image";
import get from "lodash/get";
import api from "@/lib/api/axios";
import { useCategories } from "@/context/categories-context";
import FooterMobile from "@/components/footer/footer-mobile";
import CategoriesSidebar from "@/components/CategoriesSidebar";
import HeaderMobile from "@/components/header/header-mobile";

const CategoryPage = ({ params }: { params: Promise<{ id: string; locale: string }> }) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const { categories, loading: categoryLoading } = useCategories();
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch posts when params or locale changes
  useEffect(() => {
    const fetchPosts = async () => {
      const { id } = await params;
      const categoryId = parseInt(id);

      // Fetch posts for this category
      try {
        setLoading(true);
        const response = await api.get(`/posts?include=file,translate,category&filter[category_id]=${categoryId}&_l=${locale}`);
        setPosts(response.data.data || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [params, locale]); // Removed categories from dependency array

  // Update current category when categories are loaded
  useEffect(() => {
    const updateCurrentCategory = async () => {
      if (categories.length > 0) {
        const { id } = await params;
        const categoryId = parseInt(id);
        const category = categories.find(c => c.id === categoryId);
        setCurrentCategory(category || null);
      }
    };

    updateCurrentCategory();
  }, [categories, params]);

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

  const getCategoryName = (category: Category) => {
    switch (locale) {
      case 'uz': return get(category, 'name_uz', '');
      case 'ru': return get(category, 'name_ru', '');
      case 'en': return get(category, 'name_en', '');
      default: return ''
    }
  };



  const handlePostClick = (slug: string) => {
    router.push(`/blog/${slug}`);
  };

  const handleBackToBlogs = () => {
    router.push('/blogs');
  };

  if (!currentCategory && !categoryLoading) {
    return (
      <div className="container !py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("Category not found")}</h2>
          <p className="text-gray-600 mb-6">{t("The requested category could not be found")}</p>
          <button
            onClick={handleBackToBlogs}
            className="flex items-center gap-2 text-[#ff385c] font-semibold mx-auto"
          >
            <ChevronLeft size={20} />
            {t("Back to Blogs")}
          </button>
        </div>
      </div>
    );
  }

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
        {/* Mobile Header */}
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
                        currentCategory={currentCategory}
                        isMobile={false}
                    />
                )}
              </div>
            </div>
          </aside>

          {/* Main Content - Posts Grid */}
          <main className="lg:col-span-3">
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-2">
                {getCategoryName(currentCategory)}
              </h1>
              <p className="text-gray-600">
                {posts.length} {t("posts found")}
              </p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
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
            ) : posts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{t("No posts found")}</h3>
                  <p className="text-gray-600 mb-4">{t("No posts found in this category")}</p>
                  <button
                      onClick={handleBackToBlogs}
                      className="flex items-center gap-2 text-[#ff385c] font-semibold mx-auto"
                  >
                    <ChevronLeft size={20} />
                    {t("Back to All Posts")}
                  </button>
                </div>
            ) : (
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
            )}
          </main>
        </div>
        <FooterMobile />
      </div>
    </div>
  );
};

export default CategoryPage;
