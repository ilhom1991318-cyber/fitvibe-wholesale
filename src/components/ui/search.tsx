"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/lib/hooks/useDebounce"; // pathni moslang

const Search = ({ className }: { className?: string }) => {
    const t = useTranslations("header");
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("_search") || "");
    const debouncedSearch = useDebounce(search, 500); // 500ms delay

    useEffect(() => {
        const params = new URLSearchParams(Array.from(searchParams.entries()));
        if (debouncedSearch) {
            params.set("_search", debouncedSearch);
        } else {
            params.delete("_search");
        }

        router.replace(`?${params.toString()}`);
    }, [debouncedSearch]);

    return (
        <div className={cn("relative", className)}>
            <FiSearch size={16} color="#32323280" className="absolute top-4 left-4" />
            <input
                type="text"
                placeholder={t("Search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-12 pl-10 pr-10 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base"
            />
        </div>
    );
};

export default Search;
