"use client";

import React, { useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import useDebounce from "@/hooks/useDebounce";
import { getAll } from "@/lib/api/api";
import Link from "next/link";
import Image from "next/image";
import get from "lodash/get";
import { useSystem } from "@/context/system-context";

const HeaderSearch = () => {
  const t = useTranslations("header");
  const router = useRouter();
  const pathname = usePathname();
  const { system } = useSystem();

  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 400);
  const inputRef = useRef<HTMLInputElement>(null); // 👈 Ref yaratildi

  useEffect(() => {
    if (pathname !== "/products") {
      setSearch("");
    }
  }, [pathname]);

  useEffect(() => {
    if (!debouncedSearch) {
      setResults([]);
      setShowDropdown(false);
      setLoading(false);
      return;
    }
    setLoading(true);

    const baseUrl = `/products?per_page=50&is_wholesale=1&include=translate,file&search=${encodeURIComponent(debouncedSearch)}&_l=${locale}`;
    const shopId = get(system.selectedShop, 'id');
    const url = shopId ? `${baseUrl}&shop_id=${shopId}` : baseUrl;

    getAll<any>(url)
      .then((data) => {
        const arr = data?.data || [];
        const arr1 = arr.filter(a => a.quantity > 0);
        const arr2 = arr.filter(a => a.quantity < 1);
        setResults([...arr1, ...arr2]);
        setShowDropdown(true);
      })
      .finally(() => setLoading(false));
  }, [debouncedSearch, system.selectedShop]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("_search", search.trim());
    }

    // Close the dropdown when form is submitted
    setShowDropdown(false);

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
            onFocus={() => { if (results.length) setShowDropdown(true); }}
            onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
            className={cn(
              "w-full h-12 pl-5 pr-16 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base"
            )}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setResults([]);
                setShowDropdown(false);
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
          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-14 bg-white border border-gray-200 rounded-xl shadow-lg z-[1000] max-h-80 overflow-auto">
              {loading ? (
                <div className="p-4 text-center text-gray-400">{t("Loading")}</div>
              ) : results.length ? (
                <ul>
                  {results.map((item) => {
                    const hasQuantity = item.quantity > 0;
                    return(
                        <li key={item.id} className={`px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 ${hasQuantity ? 'opacity-100' : 'opacity-50'}`}>
                          <Link href={`/products/detail/${item.slug}`} className="flex items-center gap-2 text-gray-700 w-full">
                            {item.file ? (
                                <Image
                                    src={get(item, 'file.thumbnails.small.src')}
                                    alt={get(item, 'translate.name')}
                                    width={32}
                                    height={32}
                                    className="rounded object-cover"
                                />
                            ) : (
                                <div className="w-8 h-8 bg-gray-200 rounded" />
                            )}
                            <span className="truncate">{get(item, 'translate.name')}</span>
                          </Link>
                        </li>
                    )
                  })}
                </ul>
              ) : (
                <div className="p-4 text-center text-gray-400">{t("No results")}</div>
              )}
            </div>
          )}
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
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 focus:outline-none cursor-pointer"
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

          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-14 bg-white border border-gray-200 rounded-xl shadow-lg z-[1000] max-h-80 overflow-auto">
              {loading ? (
                <div className="p-4 text-center text-gray-400">{t("Loading")}</div>
              ) : results.length ? (
                <ul>
                  {results.map((item) => (
                    <li key={item.id} className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                      <Link href={`/products/detail/${item.slug}`} className="flex items-center gap-2 text-gray-700 w-full">
                        {item.file ? (
                          <Image
                            src={get(item, 'file.thumbnails.small.src')}
                            alt={get(item, 'translate.name')}
                            width={32}
                            height={32}
                            className="rounded object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 bg-gray-200 rounded" />
                        )}
                        <span className="truncate text-sm">{get(item, 'translate.name')}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4 text-center text-gray-400">{t("No results")}</div>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default HeaderSearch;
