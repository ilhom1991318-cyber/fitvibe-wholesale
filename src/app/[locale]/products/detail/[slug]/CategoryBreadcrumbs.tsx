import React from 'react';
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {useTranslations} from "next-intl";

type Category = {
    id: number;
    slug: string;
    [key: string]: any; // name_ru, name_uz, name_en, parent
};

function extractCategoryPath(category: Category): Category[] {
    const path: Category[] = [];

    let current: Category | null = category;

    while (current) {
        path.unshift(current);
        current = current.parent || null;
    }

    return path;
}

const CategoryBreadcrumbs = ({category, locale = "ru"}) => {
    const path = extractCategoryPath(category);
    const t = useTranslations("");

    return (
        <div className="flex items-center gap-[5px]">
            <Link
                href={`/products`}
                className="text-base font-medium text-[#888888]"
            >
                {t("Категории")}
            </Link>
            <ChevronRight size={16} className="text-[#888]" />
            {path.map((cat, index) => (
                <React.Fragment key={cat.id}>
                    <Link
                        href={`/products?filter[category_id]=${cat.id}`}
                        className="text-base font-medium text-[#888888]"
                    >
                        {cat[`name_${locale}`]}
                    </Link>
                    {index !== path.length - 1 && (
                        <ChevronRight size={16} className="text-[#888]" />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

export default CategoryBreadcrumbs;
