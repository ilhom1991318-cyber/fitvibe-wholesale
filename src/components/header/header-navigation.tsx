import React from "react";
import { getTranslations } from "next-intl/server";
import { getCategories } from "@/lib/api/getCategories";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeaderNavigationDropdown from "./header-navigation-dropdown";

const HeaderNavigation = async () => {
  const t = await getTranslations("header");
  const categories = await getCategories({
    include: "children.children",
    sort: 'sort',
    extra: { root: 1 },
  });

  return (
    <div className="h-[74px] bg-primary relative">
      <div className="container h-full">
        <div className="h-full flex items-center justify-between">
          <HeaderNavigationDropdown categories={categories}/>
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
