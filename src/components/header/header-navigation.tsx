"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from "@/lib/api/getCategories";
import { Link } from "@/i18n/navigation";
import HeaderNavigationDropdown from "./header-navigation-dropdown";
import { Category } from "@/types/categories";
import { useTranslations } from "next-intl";
import {get} from "lodash";

const HeaderNavigation = () => {
  const t = useTranslations();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories({
      include: "children.children",
      sort: "sort",
      extra: { root: 1 },
    }).then((data) => {
      setCategories(data.data);
    });
  }, []);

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
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
