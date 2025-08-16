"use client";
import React, { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { Post } from "@/types/posts";
import { getCategoriesWithoutPagination, Category } from "@/lib/api/categories";
import { Calendar, ChevronRight, ChevronLeft } from "lucide-react";
import Image from "next/image";
import get from "lodash/get";
import api from "@/lib/api/axios";

const CategoryPage = ({ params }: { params: Promise<{ id: string; locale: string }> }) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await getCategoriesWithoutPagination({
          'type': '2',
          include: 'file'
        });
        setCategories(categoriesData);
      } catch (error) {
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []); // Empty dependency array - fetch only once

  // Fetch posts when params or locale changes
  useEffect(() => {
    const fetchPosts = async () => {
      const { id } = await params;
      const categoryId = parseInt(id);

      // Find current category from existing categories
      const category = categories.find(c => c.id === categoryId);
      setCurrentCategory(category || null);

      // Fetch posts for this category
      try {
        const response = await api.get(`/posts?include=file,translate,category&filter[category_id]=${categoryId}&_l=${locale}`);
        setPosts(response.data.data || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    if (categories.length > 0) {
      fetchPosts();
    }
  }, [params, locale, categories]);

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
    <div className="container !py-8">
      {/* Mobile Header */}
      <div className="min-[1100px]:hidden mb-6">
        <button
          onClick={handleBackToBlogs}
          className="flex items-center gap-2 text-[#ff385c] font-semibold mb-4"
        >
          <ChevronLeft size={20} />
          {t("Back to Blogs")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Aside - Categories */}
        <aside className="lg:col-span-1">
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
                <div className="space-y-2">
                  <Link
                    href="/blogs"
                    className="cursor-pointer group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 transition-all duration-200 text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#0BA95A]">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {t("All Posts")}
                    </span>
                  </Link>

                  {categories.map((category) => {
                    return(
                        <Link
                            key={category.id}
                            href={`/blogs/categories/${category.id}`}
                            className={`cursor-pointer group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 transition-all duration-200 text-left ${
                                currentCategory.id === category.id ? 'bg-gray-200' : ''
                            }`}
                        >
                          <div className="w-6 h-6 flex items-center justify-center">
                            {get(category, 'file.thumbnails.small.src') ? (
                                <Image
                                    src={get(category, 'file.thumbnails.small.src')}
                                    alt={getCategoryName(category)}
                                    width={24}
                                    height={24}
                                    className="w-6 h-6 object-contain"
                                />
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#0BA95A]">
                                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                            )}
                          </div>
                          <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                        {getCategoryName(category)}
                      </span>
                        </Link>
                    )
                  })}
                </div>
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
                  className="bg-white rounded-[10px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group"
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
                  <div className="p-4">
                    {/* Post Meta */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{formatDate(post.created_at)}</span>
                      </div>

                      {/* Category Tag */}
                      {get(post, 'category') && (
                        <Link
                          href={`/blogs/categories/${post.category.id}`}
                          className="inline-block bg-[#fff5f5] text-[#ff385c] text-xs font-medium px-2 py-1 rounded-full border border-[#ff385c]/20 hover:bg-[#ff385c] hover:text-white transition-colors"
                        >
                          {getCategoryName(post.category)}
                        </Link>
                      )}
                    </div>

                    {/* Post Title */}
                    <h3 className="text-lg font-bold text-[#1a1a1a] mb-3 line-clamp-2 group-hover:text-[#ff385c] transition-colors">
                      {get(post, 'translate.title', post.title)}
                    </h3>

                    {/* Post Excerpt */}
                    <p className="text-sm text-[#7d7d7d] line-clamp-3 mb-4">
                      {get(post, 'translate.excerpt', post.excerpt) ||
                       get(post, 'translate.content', post.content)?.replace(/<[^>]*>/g, '').substring(0, 120) + '...'}
                    </p>

                    {/* Read More */}
                    <div className="flex items-center text-[#ff385c] text-sm font-medium group-hover:gap-2 transition-all">
                      <span>{t("Read more")}</span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;
