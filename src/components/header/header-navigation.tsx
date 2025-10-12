"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from "@/lib/api/getCategories";
import { Link } from "@/i18n/navigation";
import HeaderNavigationDropdown from "./header-navigation-dropdown";
import { Category } from "@/types/categories";
import { useTranslations } from "next-intl";
import {get} from "lodash";
import { ChevronDown } from "lucide-react";
import {useSystem} from "@/context/system-context";

const HeaderNavigation = () => {
  const t = useTranslations();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { system } = useSystem();

  const selectedShop = get(system, 'selectedShop')

  useEffect(() => {
    if(selectedShop){
      getCategories({
        include: "children.children",
        sort: "sort",
        extra: { root: 1, is_wholesale: 1, shop_id: selectedShop.id },
      }).then((data) => {
        setCategories(data.data);
      });
    }else{
      getCategories({
        include: "children.children",
        sort: "sort",
        extra: { root: 1 },
      }).then((data) => {
        setCategories(data.data);
      });
    }
  }, [selectedShop]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="h-[68px] bg-primary relative max-[1100px]:hidden">
      <div className="container h-full">
        <div className="h-full flex items-center justify-between">
          <HeaderNavigationDropdown categories={categories} />
          <span className="w-0.5 h-6.5 bg-[#ffffff80] mr-5" />
          <Link
              href={`/brands`}
              className="h-[68px] py-[10px] px-[25px] flex items-center gap-2 cursor-pointer hover:bg-[#ffffff33] transition-colors"
          >
            <span className="font-medium text-sm text-secondary">
              {t("Brands")}
            </span>
          </Link>
          <div className="relative dropdown-container">
            <div
              className="h-[68px] py-[10px] px-[25px] flex items-center gap-2 cursor-pointer hover:bg-[#ffffff33] transition-colors"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="font-medium text-sm text-secondary">
                {t("More")}
              </span>
              <ChevronDown className={`w-4 h-4 text-secondary transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[250px]">
                <div className="py-2">
                  <Link
                    href="/products?sort=recommended"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Рекомендовано
                  </Link>
                  <Link
                    href="/products?sort=low_prices"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Скидки
                  </Link>
                  <Link
                    href="/products?sort=bestsellers"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Бестселлеры
                  </Link>
                  <Link
                    href="/products?sort=last_arrives"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Новые поступления
                  </Link>
                  <Link
                    href="/products?sort=low_sellers"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Сегодня в трендах
                  </Link>
                  <Link
                    href="/blogs"
                    className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Центр здоровья
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
