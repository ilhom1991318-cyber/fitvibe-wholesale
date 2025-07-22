import { getCategories, getCategoryBySlug } from "@/lib/api/getCategories";
import { Category } from "@/types/categories";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Categories = ({ locale, slug }: { locale: "uz" | "ru" | "en", slug?: string }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (slug) {
      getCategoryBySlug(slug, {
        include: "children",
      })
        .then((res) => {
          setCategories(res.children || []);
        })
        .finally(() => setLoading(false));
    } else {
      getCategories({
        include: "children",
        limit: 100,
        extra: {
          root: 1,
          _f: "json",
        },
        sort: "sort",
      })
        .then((res) => {
          setCategories(res.data || []);
        })
        .finally(() => setLoading(false));
    }

  }, [slug]);

  return (
    <div className="flex flex-col gap-2 pt-[15px]">
      {loading ? (
        <span>Loading...</span>
      ) : (
        categories.map((category) => (
          <Link
            href={`/products/${category.slug}`}
            key={category.id}
            className="cursor-pointer"
          >
            {category[`name_${locale}`]}{" "}

            {category.children && category.children.length > 0 && (
              <span className="text-[#666666]">
                ({category.children.length})
              </span>
            )}
          </Link>
        ))
      )}
    </div>
  );
};

export default Categories;
