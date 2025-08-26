"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { get } from "lodash";
import { ChevronDown, ChevronUp } from "lucide-react";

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

interface CategoriesSidebarProps {
  categories: ApiCategory[];
  currentCategory?: ApiCategory;
  isMobile?: boolean;
  className?: string;
}

const getCategoryName = (category: ApiCategory) => {
  return get(category, 'name_ru', get(category, 'name_uz', get(category, 'name_en', '')));
};

const CategoriesSidebar: React.FC<CategoriesSidebarProps> = ({
  categories,
  currentCategory,
  isMobile = false,
  className = ""
}) => {
  const t = useTranslations("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  if (isMobile) {
    return (
      <div className={`${className} sticky top-[74px] z-10 bg-white border-b border-gray-200`}>
        {/* Mobile Dropdown */}
        <div>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full flex items-center justify-between p-3 bg-white hover:bg-gray-50 transition-colors"
          >
            <span className="text-[18px] font-medium text-gray-900">
              {t("Центр здоровья")}
            </span>
            {isDropdownOpen ? (
              <ChevronUp className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            )}
          </button>

          {isDropdownOpen && (
            <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
              <div className="py-2">
                <Link
                  href="/blogs"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#456558]">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {t("All Posts")}
                  </span>
                </Link>

                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/blogs/categories/${category.slug}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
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
                    <span className="text-sm font-medium text-gray-700">
                      {getCategoryName(category)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Breadcrumb for category pages */}
        {currentCategory && (
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link href="/blogs" className="hover:text-gray-900 transition-colors">
              {t("All Posts")}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">
              {getCategoryName(currentCategory)}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Desktop version
  return (
    <div className={`${className}`}>
      <div className="space-y-2">
        <Link
          href="/blogs"
          className="cursor-pointer group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 transition-all duration-200 text-left"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#456558]">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
            {t("All Posts")}
          </span>
        </Link>

        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/blogs/categories/${category.slug}`}
            className={`cursor-pointer group w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 transition-all duration-200 text-left ${
              currentCategory?.slug === category.slug ? 'bg-gray-200' : ''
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
        ))}
      </div>
    </div>
  );
};

export default CategoriesSidebar;
