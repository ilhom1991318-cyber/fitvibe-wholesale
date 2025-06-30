import { cn } from "@/lib/utils";
import React from "react";
import { FiSearch } from "react-icons/fi";
import {useTranslations} from "next-intl";

const Search = ({ className }: { className?: string }) => {
    const t = useTranslations("header");

    return (
    <div className={cn("relative", className)}>
      <FiSearch size={16} color="#32323280" className="absolute top-4 left-4" />
      <input
        type="text"
        placeholder={t("Search")}
        className="w-full h-12 pl-10 pr-10 py-2 border border-gray-300 rounded-[50px] focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-base"
      />
    </div>
  );
};

export default Search;
