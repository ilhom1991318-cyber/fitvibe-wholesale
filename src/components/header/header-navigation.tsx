"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from "@/lib/api/getCategories";
import { Link, usePathname } from "@/i18n/navigation";
import HeaderNavigationDropdown from "./header-navigation-dropdown";
import { Category } from "@/types/categories";
import { useTranslations } from "next-intl";

const HeaderNavigation = () => {
  const t = useTranslations();
  const pathname = usePathname();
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

  if (pathname === "/auth") return null;

  return (
    <div className="h-[74px] bg-primary relative max-[1100px]:hidden">
      <div className="container h-full">
        <div className="h-full flex items-center justify-between">
          <HeaderNavigationDropdown categories={categories} />
          <span className="w-0.5 h-6.5 bg-[#ffffff80] mr-5" />
          <Link
            href="/brands"
            className="font-bold text-secondary leading-[100%]"
          >
            {t("Brands")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
