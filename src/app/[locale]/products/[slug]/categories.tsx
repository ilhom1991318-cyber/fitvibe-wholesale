import { getCategoryBySlug } from "@/lib/api/getCategories";
import { cn } from "@/lib/utils";
import { Category } from "@/types/categories";
import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useUpdateFilterQuery } from "@/lib/useUpdateFilterQuery";

const Categories = ({ locale }: { locale: "uz" | "ru" | "en" }) => {
  const updateQuery = useUpdateFilterQuery();
  const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
  const updateFilterQuery = useUpdateFilterQuery();
  // Current categories to display
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const categorySlug = params.slug;

  // Fetch categories on mount
  useEffect(() => {
    setLoading(true);
    getCategoryBySlug(categorySlug, {
      include: "children.file,file,children.children.children",
      limit: 100,
      extra: {
        root: 1,
        _f: "json",
      },
      sort: "sort",
    })
      .then((res) => {
        setCategories(res.children || []);
        setSelectedCategories(res ? [res] : []);
      })
      .finally(() => setLoading(false));
  }, [categorySlug]);

  // Update categories when navigating deeper
  useEffect(() => {
    if (selectedCategories.length > 0) {
      setCategories(selectedCategories.at(-1)?.children || []);
    }
  }, [selectedCategories]);

  // Handle selecting a category from the list
  function handleSelectCategory(category: Category) {
    const newSelected = [...selectedCategories, category];
    setSelectedCategories(newSelected);
    updateQuery("category_id", category.id);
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
      updateFilterQuery("category_id", filteredCategories.at(-1)?.id);
    } else {
      updateFilterQuery("category_id", undefined);
    }
  }

  return (
    <div className="flex flex-col gap-2 pt-[15px]">
      {/* Breadcrumb navigation */}
      <ul>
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
            {category.children && (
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
