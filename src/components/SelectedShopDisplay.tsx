"use client";
import React from "react";
import { useSelectedShop } from "@/hooks/useSelectedShop";
import { useLocale } from "next-intl";
import { Shop } from "@/types/shops";

const SelectedShopDisplay = () => {
  const { selectedShop, clearSelectedShop } = useSelectedShop();
  const locale = useLocale();

  if (!selectedShop) {
    return null;
  }

  const getShopName = (shop: Shop) => {
    switch (locale) {
      case "ru":
        return shop.name_ru || shop.name_en || shop.name || 'Unknown Shop';
      case "uz":
        return shop.name_uz || shop.name_en || shop.name || 'Unknown Shop';
      default:
        return shop.name_en || shop.name || 'Unknown Shop';
    }
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm text-blue-600 font-medium">Selected Shop:</span>
          <span className="ml-2 text-blue-800 font-semibold">
            {getShopName(selectedShop)}
          </span>
        </div>
        <button
          onClick={clearSelectedShop}
          className="text-blue-600 hover:text-blue-800 text-sm underline"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default SelectedShopDisplay;
