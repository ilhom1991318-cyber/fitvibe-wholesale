"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { FC } from "react";

interface Category {
  id: string;
  name: string;
}

const CategoryFilter: FC = () => {
  const categories: Category[] = [
    { id: "fitness", name: "Fitness" },
    { id: "beauty", name: "Beauty" },
    { id: "grocery", name: "Grocery" },
    { id: "bath-hygiene", name: "Bath and hygiene" },
    { id: "pets", name: "Pets" },
    { id: "bath-hygiene-2", name: "Bath and hygiene" },
    { id: "home-products", name: "Home products" },
    { id: "pets-2", name: "Pets" },
    { id: "home-products-2", name: "Home products" },
  ];

  const [activeCategory, setActiveCategory] = useState<string>("fitness");

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "outline"}
          onClick={() => handleCategoryClick(category.id)}
          className={`
                rounded-full px-[15px] py-2 text-[21px] leading-[1.5] font-normal transition-all duration-200 whitespace-nowrap cursor-pointer
                ${
                  activeCategory === category.id
                    ? "bg-[#ff385c] hover:bg-[#ff385c] text-white border-[#00000080]"
                    : "bg-transparent hover:bg-gray-50 text-[#111111] border-gray-300 hover:border-gray-400"
                }
              `}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
