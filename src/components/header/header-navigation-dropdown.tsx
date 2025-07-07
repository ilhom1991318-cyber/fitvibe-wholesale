'use client'
import React, { useState, useRef } from 'react';
import { Link } from "@/i18n/navigation";
import { get } from "lodash";
import { useLocale, useTranslations } from "next-intl";

function splitIntoFiveGroups(items) {
    const groups = [[], [], [], [], []];
    items.forEach((item, i) => {
        groups[i % 5].push(item);
    });
    return groups;
}

const HeaderNavigationDropdown = ({ categories }) => {
    const t = useTranslations("header");
    const locale = useLocale();
    const items = get(categories, 'data', []);
    const [activeItem, setActiveItem] = useState(null);
    const [isVisible, setVisible] = useState(false);
    const hoverDelayTimeout = useRef<NodeJS.Timeout | null>(null);

    const childrenItems = get(activeItem, 'children', []);
    const grouped = splitIntoFiveGroups(childrenItems);

    const handleMouseEnter = (item) => {
        setActiveItem(item);

        if (hoverDelayTimeout.current) {
            clearTimeout(hoverDelayTimeout.current);
        }

        hoverDelayTimeout.current = setTimeout(() => {
            setVisible(true);
        }, 500);
    };

    const handleMouseLeave = () => {
        if (hoverDelayTimeout.current) {
            clearTimeout(hoverDelayTimeout.current);
        }
        setVisible(false);
    };

    return (
        <ul className="flex items-center flex-1" onMouseLeave={handleMouseLeave}>
            <li onMouseEnter={handleMouseLeave} className="h-[74px] py-[15px] px-[25px] flex items-center gap-2 cursor-pointer hover:bg-[#ffffff33] transition-colors">
                <Link href="/products">
                    <span className="font-medium text-base text-secondary">
                        {t("All categories")}
                    </span>
                </Link>
            </li>
            {items.map((ct) => (
                <li
                    key={ct.id}
                    onMouseEnter={() => handleMouseEnter(ct)}
                >
                    <Link
                        href={`/products/${ct.slug}`}
                        className="h-[74px] py-[15px] px-[25px] flex items-center gap-2 cursor-pointer hover:bg-[#ffffff33] transition-colors"
                    >
                        <span className="font-medium text-base text-secondary">
                            {get(ct, `name_${locale}`, ct.name_ru)}
                        </span>
                    </Link>
                </li>
            ))}

            <div
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={handleMouseLeave}
                className={`header-navigation-dropdown ${isVisible ? '--opened' : ''}`}
            >
                <div className="container">
                    <div className="grid grid-cols-5 gap-6 p-6 bg-white">
                        {grouped.map((group, i) => (
                            <div key={i} className="space-y-6">
                                {group.map((item, j) => (
                                    <div key={j}>
                                        <Link
                                            onClick={() => setVisible(false)}
                                            href={`/products?filter[category_id]=${item.id}`}
                                            className="hover:underline font-bold mb-1"
                                        >
                                            {item[`name_${locale}`]}
                                        </Link>
                                        {item.children?.length > 0 && (
                                            <ul className="space-y-1 text-sm">
                                                {item.children.slice(0, 5).map((child, k) => (
                                                    <li
                                                        key={k}
                                                        className='hover:underline'
                                                        onClick={() => setVisible(false)}
                                                    >
                                                        <Link href={`/products?filter[category_id]=${child.id}`}>
                                                            {child[`name_${locale}`]}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ul>
    );
};

export default HeaderNavigationDropdown;
