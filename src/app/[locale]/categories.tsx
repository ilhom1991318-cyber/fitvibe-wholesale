'use client';
import React, { useEffect } from 'react';
import { Button } from "@/components/ui/button";

type Category = {
    id: number;
    name_ru: string;
    name_uz: string;
    name_en: string;
};

type Props = {
    items?: Category[];
    activeCategory: number | string | null;
    setActiveCategory: (id: number | null) => void;
};

const Categories = ({
                        items = [],
                        activeCategory,
                        setActiveCategory,
                    }: Props) => {

    useEffect(() => {
        if (!activeCategory) {
            if (items) {
                setActiveCategory(items[0] ? items[0].id : null);
            }
        }
    }, [items]);

    return (
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {items?.map((category) => (
                <Button
                    key={category.id}
                    variant={activeCategory === category.id ? "default" : "outline"}
                    onClick={() => {
                        setActiveCategory(category.id);
                    }}
                    className={`rounded-full px-[15px] py-2 text-[21px] leading-[1.5] font-normal transition-all duration-200 whitespace-nowrap cursor-pointer
            ${
                        activeCategory === category.id
                            ? "bg-[#ff385c] hover:bg-[#ff385c] text-white border-[#00000080]"
                            : "bg-transparent hover:bg-gray-50 text-[#111111] border-gray-300 hover:border-gray-400"
                    }
          `}
                >
                    {category.name_ru}
                </Button>
            ))}
        </div>
    );
};

export default Categories;
