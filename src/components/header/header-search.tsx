"use client";

import React, { useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";

const HeaderSearch = () => {
    const t = useTranslations("header");
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("_search") || "");
    const inputRef = useRef<HTMLInputElement>(null); // 👈 Ref yaratildi

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const params = new URLSearchParams(Array.from(searchParams.entries()));

        if (search) {
            params.set("_search", search);
        } else {
            params.delete("_search");
        }

        router.replace(`/products/?${params.toString()}`);
        setSearch("");

        inputRef.current?.blur(); // 👈 Submitdan so‘ng blur
    };

    return (
        <div className="flex-1 ml-14 hidden md:block">
            <form onSubmit={handleSubmit}>
                <div className="relative">
                    <input
                        ref={inputRef} // 👈 Ref ulash
                        type="text"
                        placeholder={t("Search")}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-12 pl-5 pr-16 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base"
                    />
                    <button
                        type="submit"
                        className="cursor-pointer flex items-center justify-center absolute top-2 w-[32px] h-[32px] right-2 text-white bg-red-500 hover:bg-red-600 transition p-1 text-sm rounded-full"
                    >
                        <FiSearch size={16} color="#fff" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default HeaderSearch;
