"use client";
import type React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import axios from "axios";
import { useEffect, useState } from "react";
import get from "lodash/get";
import { useSystem } from "@/context/system-context";
import { cn } from "@/lib/utils";

const ShopByCategory = ({ locale }) => {
  const t = useTranslations("");
  const [categories, setCategories] = useState([]);
  const { setSystem } = useSystem();

  const loadCategories = () => {
    axios
      .get(
        `${process.env.NEXT_PUBLIC_API_URL}/categories?include=file&sort=sort&root=1&_f=json`
      )
      .then(({ data }) => {
        const items = data.data;
        setCategories(items);
        setSystem((prev) => {
          return {
            ...prev,
            parent_categories: items,
          };
        });
      })
      .catch((error) => {});
  };
  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <section
      className={cn(
        "py-[50px] bg-[#f7f8f7]",
        "max-md:pt-[15px] max-md:pb-[20px]"
      )}
    >
      <div className="container">
        <h2
          className={cn(
            "mb-7.5 text-[32px] leading-[1] font-bold",
            "max-md:text-base max-md:mb-[15px]"
          )}
        >
          {t("Shop by category")}
        </h2>

        <div
          className={cn(
            "grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6 grid-rows-[177px]",
            "max-[1400px]:grid-rows-[140px] max-md:grid-cols-2 max-md:grid-rows-[auto] max-md:gap-[13px_15px]"
          )}
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products/${category.slug}`}
              className={cn(
                "flex flex-col items-center justify-center group bg-[#fffffff7] rounded-[18px]",
                "max-md:flex-row max-md:py-5 max-md:px-4 max-md:gap-2 max-md:items-center"
              )}
            >
              <div className="transition-transform duration-200 group-hover:scale-110 flex justify-center">
                {category.file && (
                  <img
                    width={50}
                    className={cn("mb-3 shrink-0", "max-md:size-6 max-md:mb-0")}
                    src={get(category, "file.thumbnails.small.src", "")}
                    alt=""
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-primary text-sm md:text-base font-medium text-center px-5",
                  "max-md:px-0"
                )}
              >
                {category[`name_${locale}`]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
