"use client";

import React, { useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const HeaderSearch = () => {
  const t = useTranslations("header");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [search, setSearch] = useState(searchParams.get("_search") || "");
  const inputRef = useRef<HTMLInputElement>(null); // 👈 Ref yaratildi

  useEffect(() => {
    if (pathname !== "/products") {
      setSearch("");
    }
  }, [pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("_search", search.trim());
    }

    router.replace(`/products/?${params.toString()}`);
  };

  return (
    <div className="flex-1 ml-14 block max-[1100px]:ml-0">
      <form onSubmit={handleSubmit}>
        <div className="relative max-[1100px]:hidden">
          <input
            ref={inputRef} // 👈 Ref ulash
            type="text"
            placeholder={t("Search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "w-full h-12 pl-5 pr-16 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base"
            )}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                inputRef.current?.focus();
              }}
              className="absolute top-2 right-10 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 focus:outline-none cursor-pointer"
              tabIndex={-1}
              aria-label={t("Clear search")}
            >
              &#10005;
            </button>
          )}
          <button
            type="submit"
            className={cn(
              "cursor-pointer flex items-center justify-center absolute top-2 w-[32px] h-[32px] right-2 text-white bg-red-500 hover:bg-red-600 transition p-1 text-sm rounded-full"
            )}
          >
            <FiSearch size={16} color="#fff" />
          </button>
        </div>
        <div className="relative min-[1100px]:hidden">
          <input
            ref={inputRef} // 👈 Ref ulash
            type="text"
            placeholder={t("Search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "w-full h-12 pl-[41px] pr-16 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base bg-white"
            )}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                inputRef.current?.focus();
              }}
              className="absolute top-2 left-10 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 focus:outline-none cursor-pointer"
              tabIndex={-1}
              aria-label={t("Clear search")}
            >
              &#10005;
            </button>
          )}
          <button
            type="submit"
            className={cn(
              "cursor-pointer flex items-center justify-center absolute top-2 w-[32px] h-[32px] left-2 text-white bg-red-500 hover:bg-red-600 transition p-1 text-sm rounded-full",
              "max-[1100px]:bg-transparent"
            )}
          >
            <FiSearch size={16} color="#a0a0a0" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeaderSearch;
