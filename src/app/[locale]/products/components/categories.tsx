import { getCategories } from "@/lib/api/getCategories";
import { cn } from "@/lib/utils";
import { Category } from "@/types/categories";
import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import qs from "qs";
import {useTranslations} from "next-intl";

const Categories = ({ locale }: { locale: "uz" | "ru" | "en" }) => {
  const t = useTranslations("");

  // Selected categories for breadcrumb navigation
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  // Top/root categories for reset/back
  const [topCategories, setTopCategories] = useState<Category[]>([]);
  // Current categories to display
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const searchParams = useSearchParams();

  // Fetch categories on mount
  useEffect(() => {
    setLoading(true);
    getCategories({
      include: "children.file,file,children.children.children",
      limit: 100,
      extra: {
        root: 1,
        _f: "json",
      },
      sort: "sort",
    })
      .then((res) => {
        setCategories(res.data || []);
        setTopCategories(res.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  // Update categories when navigating deeper
  useEffect(() => {
    if (selectedCategories.length > 0) {
      setCategories(selectedCategories.at(-1)?.children || []);
    }
  }, [selectedCategories]);

  // Update category in query string using qs
  function updateCategoryInQuery(categoryId?: number) {
    // Parse current query string into object
    const queryObj = qs.parse(searchParams.toString(), {
      ignoreQueryPrefix: true,
    });

    // Ensure filter object exists and is an object
    if (
      !queryObj.filter ||
      typeof queryObj.filter !== "object" ||
      Array.isArray(queryObj.filter)
    ) {
      queryObj.filter = {};
    }

    // Add or remove category id
    if (categoryId) {
      (queryObj.filter as Record<string, string | number>).category_id =
        categoryId;
    } else {
      delete (queryObj.filter as Record<string, string | number>).category_id;
    }

    // Stringify back to query string
    const newQuery = qs.stringify(queryObj, {
      addQueryPrefix: true,
      encode: false,
    });

    router.replace(newQuery || "?");
  }

  // Handle breadcrumb/back navigation
  function handleCategoryClick(category: Category) {
    let isSelectedShowed = false;
    const filteredCategories = selectedCategories.filter((ca) => {
      if (isSelectedShowed) return false;
      if (ca.id === category.id) {
        isSelectedShowed = true;
      }
      return true;
    });
    setSelectedCategories(filteredCategories);

    // Update query
    if (filteredCategories.length > 0) {
      updateCategoryInQuery(filteredCategories.at(-1)?.id);
    } else {
      updateCategoryInQuery(undefined);
    }
  }

  // Handle selecting a category from the list
  function handleSelectCategory(category: Category) {
    const newSelected = [...selectedCategories, category];
    setSelectedCategories(newSelected);
    updateCategoryInQuery(category.id);
  }

  // Handle "All categories" click
  function handleAllCategories() {
    setCategories(topCategories);
    setSelectedCategories([]);
    updateCategoryInQuery(undefined);
  }

  return (
    <div className="flex flex-col gap-2 pt-[15px]">
      {/* Breadcrumb navigation */}
      <ul>
        {selectedCategories.length === 0 ? (
          <li key={"all"} className="flex items-center gap-2 text-[#000]">
            <span className={cn("text-[#000000e0] font-semibold")}>
              {t("All categories")}
            </span>
          </li>
        ) : (
          <li
            key={"all-back"}
            className="flex items-center gap-2 cursor-pointer text-[#666]"
            onClick={handleAllCategories}
          >
            <ChevronLeft size={18} />
            <span className={cn("text-[#000000e0] font-semibold")}>
              {t("All categories")}
            </span>
          </li>
        )}
        {/* Show selected categories as breadcrumbs */}
        {selectedCategories.length > 0 &&
          selectedCategories.map((category) => (
            <li
              key={category.id}
              className="flex items-center gap-2 cursor-pointer text-[#666]"
              onClick={() => handleCategoryClick(category)}
            >
              {category.children && <ChevronLeft size={18} />}
              <span
                className={cn(
                  "text-[#000000e0] font-semibold",
                  !category.children && "text-[#2c7500]"
                )}
              >
                {category[`name_${locale}`]}
              </span>
            </li>
          ))}
      </ul>
      {/* Category list */}
      {loading ? (
        <span>Loading...</span>
      ) : (
        categories.map((category) => (
          <p
            key={category.id}
            className="cursor-pointer"
            onClick={() => handleSelectCategory(category)}
          >
            {category[`name_${locale}`]}{" "}

            {category.children && category.children.length > 0 && (
                <span className="text-[#666666]">
                  ({category.children.length})
                </span>
            )}
          </p>
        ))
      )}
    </div>
  );
};

export default Categories;
