import { getCategoryBySlug } from "@/lib/api/getCategories";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import get from "lodash/get";
import Link from "next/link";
import {useTranslations} from "next-intl";

const Categories = ({ locale }: { locale: "uz" | "ru" | "en" }) => {
  const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(null)
  const [parents, setParents] = useState([]);
  const t = useTranslations("");

  const categorySlug = params.slug;

  // Fetch categories on mount
  useEffect(() => {
    setLoading(true);
    getCategoryBySlug(categorySlug, {
      include: "children,parent.parent.parent",
      limit: 100,
      extra: {
        root: 1,
        _f: "json",
      },
      sort: "sort",
    })
      .then((res) => {
        setCategory(res)
        let parents = [];
        const parent = get(res, 'parent');
        if(parent){
          parents = [...parents, parent];
          const pp = get(parent, 'parent');
          if(pp){
            const ppp = get(pp, 'parent');
            parents = [...parents, pp]
            if(ppp){
              parents = [...parents, ppp]
            }
          }
        }
        setParents(parents)
      })
      .finally(() => setLoading(false));
  }, [categorySlug]);

  return (
    <div className="flex flex-col gap-2 pt-[15px]">
      {/* Breadcrumb navigation */}
      <ul>
        <li className="cursor-pointer text-[#666]">
          <Link href={`/products`} className='flex items-center gap-2'>
            <ChevronLeft size={18} />
            <span
                className={cn(
                    "text-[#000000e0] font-semibold"
                )}
            >
                  {t("Все категории")}
                </span>
          </Link>
        </li>
        {parents.map(category => {
          return category && (
              <li key={category.id} className="cursor-pointer text-[#666]">
                <Link href={`/products/${category.slug}`} className='flex items-center gap-2'>
                  <ChevronLeft size={18} />
                  <span
                      className={cn(
                          "text-[#000000e0] font-semibold"
                      )}
                  >
                  {category[`name_${locale}`]}
                </span>
                </Link>
              </li>
          )
        })}
        {category && (
            <>
              <li
                  key={category.id}
                  className="cursor-pointer text-[#666]"
              >
                <Link href={`/products/${category.slug}`} className='flex items-center gap-2'>
                  {category.children && <ChevronLeft size={18} />}
                  <span
                      className={cn(
                          "text-[#000000e0] font-semibold",
                          !category.children && "text-[#2c7500]"
                      )}
                  >
                {category[`name_${locale}`]}
              </span>
                </Link>
              </li>
            </>
        )}
      </ul>
      {get(category, 'children', []).length > 0 && (
          category.children.map((category) => (
              <Link
                  href={`/products/${category.slug}`}
                  key={category.id}
                  className="cursor-pointer"
              >
                {category[`name_${locale}`]}
              </Link>
          ))
      )}
    </div>
  );
};

export default Categories;
