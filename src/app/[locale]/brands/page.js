'use client'
import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useLocale } from "next-intl";
import Link from "next/link";

// Kirill → Lotin transliteratsiyasi
const cyrillicToLatinMap = {
    'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'E',
    'Ж': 'Z', 'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M',
    'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U',
    'Ф': 'F', 'Х': 'H', 'Ц': 'T', 'Ч': 'C', 'Ш': 'S', 'Щ': 'S',
    'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Y', 'Я': 'Y'
};

const convertFirstLetterToLatin = (char) => {
    const upperChar = char.toUpperCase();
    return cyrillicToLatinMap[upperChar] || upperChar;
};

const groupByAlphabet = (brands) => {
    const grouped = {};

    brands.forEach((brand) => {
        const name = brand.name_en?.trim();
        if (!name) return;

        const firstChar = name[0];
        const latinChar = convertFirstLetterToLatin(firstChar);
        const groupKey = /^[A-Z]$/.test(latinChar) ? latinChar : '0-9';

        if (!grouped[groupKey]) grouped[groupKey] = [];
        grouped[groupKey].push(brand);
    });

    const sortedKeys = Object.keys(grouped).sort((a, b) => {
        if (a === '0-9') return -1;
        if (b === '0-9') return 1;
        return a.localeCompare(b);
    });

    return sortedKeys.map((key) => ({ key, items: grouped[key] }));
};

const Page = () => {
    const locale = useLocale();
    const [brands, setBrands] = useState([]);

    useEffect(() => {
        axios
            .get(`${process.env.NEXT_PUBLIC_API_URL}/brands?include=file&per_page=1000&sort=name_${locale}&_f=json`)
            .then(({ data }) => setBrands(data))
            .catch(console.error);
    }, [locale]);

    const grouped = groupByAlphabet(brands);
    const keysWithBrands = new Set(grouped.map(g => g.key));

    const handleScrollTo = (key) => {
        const el = document.getElementById(`group-${key}`);
        if (el) {
            const yOffset = -160; // sticky header offset
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    const alphabet = ['0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    return (
        <div className='container'>
            <div className="py-6 space-y-8">
                {/* Alphabet Navigation */}
                <div>
                    <h2 className="text-2xl font-bold mb-2">Бренды A–Z</h2>
                    <div className="border-y py-2 flex flex-wrap justify-between">
                        {alphabet.map(letter => {
                            const isActive = keysWithBrands.has(letter);
                            return (
                                <button
                                    key={letter}
                                    onClick={() => isActive && handleScrollTo(letter)}
                                    disabled={!isActive}
                                    className={`text-md font-semibold px-2 py-1 transition-all duration-150 ${
                                        isActive
                                            ? 'text-orange-500 hover:underline cursor-pointer'
                                            : 'text-gray-400 cursor-not-allowed'
                                    }`}
                                >
                                    {letter}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Brand Groups */}
                {grouped.map(({ key, items }) => (
                    <div key={key} id={`group-${key}`} className="pb-6 mb-6 border-b border-gray-200">
                        <h3 className="text-2xl font-bold text-orange-500 mb-4">{key}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                            {items.map((brand) => (
                                <Link
                                    key={brand.id}
                                    href={`/products?filter[brand_ids]=${brand.id}`}
                                    className="text-blue-700 hover:underline text-sm"
                                >
                                    {brand.name_en}
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Page;
