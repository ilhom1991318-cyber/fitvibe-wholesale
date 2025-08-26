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
import { ChevronLeft, Calendar } from "lucide-react";
import Image from "next/image";
import get from "lodash/get";
import api from "@/lib/api/axios";
import { useCategories } from "@/context/categories-context";
import FooterMobile from "@/components/footer/footer-mobile";
import RelatedProducts from "./RelatedProducts";
import RelatedBlogs from "./RelatedBlogs";
import SmallProductCard from "./SmallProductCard";
import HeaderMobile from "@/components/header/header-mobile";
import CategoriesSidebar from "@/components/CategoriesSidebar";

const BlogDetailPage = ({ params }: { params: Promise<{ slug: string; locale: string }> }) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const { categories, loading: categoryLoading } = useCategories();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { slug } = await params;

      // Fetch post
      try {
        setLoading(true);
        const response = await api.get(`/posts/${slug}?include=file,translate,category,products.file,products.translate,products.promotionGroup&_l=${locale}`);
        setPost(response.data);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params, locale]);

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

  const getCategoryName = (category: any) => {
    switch (locale) {
      case 'uz': return category.name_uz;
      case 'ru': return category.name_ru;
      case 'en': return category.name_en;
      default: return category.name_ru;
    }
  };

  const [isMobile, setIsMobile] = useState(false);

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

  if (loading) {
    return (
      <div className="container !py-8">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{
            borderColor: "var(--third-color)",
            borderTopColor: "transparent",
          }}></div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container !py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("Post not found")}</h2>
          <p className="text-gray-600">{t("The requested post could not be found")}</p>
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
        <div className="flex flex-col lg:flex-row">
          {/* Left Aside - Categories */}
          <aside className="hidden lg:block lg:w-[260px] lg:min-w-[260px] lg:flex-shrink-0">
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
                      {categories.map((category, index) => (
                          <Link
                              key={category.id}
                              href={`/blogs/categories/${category.slug}`}
                              className="cursor-pointer group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 transition-all duration-200 text-left"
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
                      ))}
                    </div>
                )}
              </div>
            </div>
          </aside>

          {/* Center Content - Post */}
          <main className="lg:w-[calc(100%-560px)] lg:px-8 w-full">
            <article className="bg-white overflow-hidden">
              {/* Post Image */}
              {get(post, 'file.thumbnails.normal.src') && (
                  <div className="relative mb-6" style={{paddingBottom: "55%"}}>
                    <Image
                        src={get(post, 'file.thumbnails.normal.src')}
                        alt={get(post, 'translate.title', post.title)}
                        fill
                        className="object-cover rounded-[10px]"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/images/product-img.png';
                        }}
                    />
                  </div>
              )}

              {/* Post Content */}
              <div className="">
                {/* Post Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{formatDate(post.created_at)}</span>
                  </div>

                  {/* Category Tag */}
                  {get(post, 'category') && (
                      <Link
                          href={`/blogs/categories/${post.category.slug}`}
                          className="inline-block bg-[#fff5f5] text-[#ff385c] text-xs font-medium px-2 py-1 rounded-full border border-[#ff385c]/20 hover:bg-[#ff385c] hover:text-white transition-colors"
                      >
                        {getCategoryName(post.category)}
                      </Link>
                  )}
                </div>

                {/* Post Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-6">
                  {get(post, 'translate.title', post.title)}
                </h1>

                {/* Post Content */}
                <div
                    className="prose prose-lg max-w-none text-[#7d7d7d] leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: get(post, 'translate.content', post.content) || ''
                    }}
                />
              </div>
            </article>

            {/* Related Products */}
            {get(post, 'products', []).length > 0 && (
                <RelatedProducts products={get(post, 'products', [])} />
            )}

            {/* Related Blogs */}
            <RelatedBlogs currentPost={post} />
          </main>

          {/* Right Aside - Products */}
          <aside className="lg:w-[300px] lg:min-w-[300px] lg:max-w-[300px] max-[1100px]:hidden">
            <div className="sticky top-[180px]">
              <div className="rounded-[10px] py-[20px] px-[20px] bg-gray-100 h-[calc(100vh-230px)] overflow-hidden overflow-y-auto">
                <h3 className="px-3 text-lg font-bold text-[#1a1a1a] mb-3">
                  {t("Products featured in the article")}
                </h3>

                {get(post, 'products', []).length > 0 ? (
                    <div className="space-y-4">
                      {get(post, 'products', []).slice(0, 6).map((product) => (
                          <SmallProductCard
                              key={product.id}
                              item={product}
                              className="h-auto"
                          />
                      ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">{t("No products in this article")}</p>
                    </div>
                )}
              </div>
            </div>
          </aside>
        </div>

        <FooterMobile />
      </div>
    </div>
  );
};

export default BlogDetailPage;
