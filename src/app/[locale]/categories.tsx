"use client";
import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Category = {
  id: number;
  name_ru: string;
  name_uz: string;
  name_en: string;
};

type Props = {
  items?: Category[];
  activeCategory?: number | string | null;
  setActiveCategory?: (id: number | null) => void;
  onCategoryChange?: (category: Category) => void;
  shop_id?: string | number;
};

const Categories = ({
  items = [],
  activeCategory = null,
  setActiveCategory = () => { },
  onCategoryChange = () => { },
  shop_id,
}: Props) => {
  useEffect(() => {
    if (!activeCategory) {
      if (items) {
        setActiveCategory(items[0] ? items[0].id : null);
      }
    }
  }, [items]);


  return (
    <div
      className={cn(
        "flex flex-wrap gap-3 justify-center scrollbar-none",
        "max-md:flex-nowrap max-md:justify-start max-md:overflow-x-auto"
      )}
    >
      {items?.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "outline"}
          onClick={() => {
            setActiveCategory(category.id);
            onCategoryChange(category);
          }}
          className={`rounded-full px-[15px] py-2 text-[21px] leading-[1.5] font-normal transition-all duration-200 whitespace-nowrap cursor-pointer
            ${activeCategory === category.id
              ? "bg-[#ff385c] hover:bg-[#ff385c] text-white border-[#00000080]"
              : "bg-transparent hover:bg-gray-50 text-[#111111] border-gray-300 hover:border-gray-400"
            }
            max-md:first:ml-5 max-md:text-[14px]
          `}
        >
          {category.name_ru}
        </Button>
      ))}
    </div>
  );
};

export default Categories;
