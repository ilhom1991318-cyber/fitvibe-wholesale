"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getAllShops } from "@/lib/api/shops";
import { Shop } from "@/types/shops";
import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useSystem } from "@/context/system-context";

const HeaderShopsDropdown = () => {
  const t = useTranslations("header");
  const locale = useLocale();
  const { setSelectedShop, system } = useSystem();
  const [isOpen, setIsOpen] = useState(false);
  const [shops, setShops] = useState<Shop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredShop, setHoveredShop] = useState<Shop | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchShops = async () => {
      try {
        setIsLoading(true);
        setError(null);

        console.log('Fetching shops...');
        const shopsData = await getAllShops();
        console.log('Shops API response:', shopsData);

        // Ensure shopsData is an array
        if (Array.isArray(shopsData)) {
          console.log('Shops data is array, length:', shopsData.length);
          setShops(shopsData);
        } else if (shopsData && typeof shopsData === 'object' && shopsData !== null && 'data' in shopsData) {
          // Handle case where API returns { data: [...] }
          const data = (shopsData as any).data;
          console.log('Shops data from data property:', data);
          setShops(Array.isArray(data) ? data : []);
        } else {
          console.warn('Unexpected shops data format:', shopsData);
          setShops([]);
        }
      } catch (error) {
        console.error("Failed to fetch shops:", error);
        setError("Failed to load shops");
        setShops([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShops();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const getShopName = (shop: Shop) => {
    console.log('Getting shop name for:', shop, 'locale:', locale);
    switch (locale) {
      case "ru":
        return shop.name_ru || shop.name_en || shop.name || 'Unknown Shop';
      case "uz":
        return shop.name_uz || shop.name_en || shop.name || 'Unknown Shop';
      default:
        return shop.name_en || shop.name || 'Unknown Shop';
    }
  };

  const getShopDescription = (shop: Shop) => {
    switch (locale) {
      case "ru":
        return shop.description_ru || shop.description_en || shop.description || '';
      case "uz":
        return shop.description_uz || shop.description_en || shop.description || '';
      default:
        return shop.description_en || shop.description || '';
    }
  };

  const getImageSrc = (imageField: Shop['file'] | Shop['photo']) => {
    if (typeof imageField === 'string') {
      return imageField;
    } else if (imageField && typeof imageField === 'object' && 'thumbnails' in imageField) {
      return (imageField as any).thumbnails?.small?.src || '';
    }
    return '';
  };

  const handleShopClick = (shop: Shop) => {
    setSelectedShop(shop);
    setIsOpen(false);
  };

  const handleClearShop = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedShop(null);
  };

  // Don't render component if no shops available
  if (!Array.isArray(shops) || shops.length < 1) {
    return null;
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-2">
        <Link
          href="/shops"
          className="flex items-center gap-2 text-third font-semibold hover:text-red-500 transition-colors cursor-pointer"
        >
          {system.selectedShop ? (
            <>
              <div className="w-6 h-6 relative bg-gray-100 rounded flex items-center justify-center">
                {system.selectedShop.file ? (
                  <Image
                    src={getImageSrc(system.selectedShop.file)}
                    alt={getShopName(system.selectedShop)}
                    fill
                    className="object-cover rounded"
                  />
                ) : (
                  <span className="text-gray-500 text-xs">No Icon</span>
                )}
              </div>
              <span className="text-black font-semibold">
                {getShopName(system.selectedShop)}
              </span>
            </>
          ) : (
            t("Shops")
          )}
        </Link>
        
        {system.selectedShop && (
          <button
            onClick={handleClearShop}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            title="Clear selected shop"
          >
            <X className="w-3 h-3 text-gray-500 hover:text-gray-700" />
          </button>
        )}
        
        <button
          onClick={toggleDropdown}
          className="p-1 hover:bg-gray-200 rounded-full transition-colors"
          title="View all shops"
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-2 w-[700px] bg-white shadow-lg rounded-lg border border-gray-200 z-50 animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
        >
          <div className="p-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Left Section - Shop Categories */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t("Shops")}
                </h3>
                <div className="space-y-3">
                  {isLoading ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg animate-pulse">
                          <div className="w-10 h-10 bg-gray-200 rounded"></div>
                          <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </div>
                      ))}
                    </div>
                  ) : error ? (
                    <div className="text-center text-red-500 py-4">
                      <p>{error}</p>
                    </div>
                  ) : (
                    shops.map((shop) => (
                      <Link
                        key={shop.id}
                        href={`/products`}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer border border-gray-200 hover:border-gray-300"
                        onMouseEnter={() => setHoveredShop(shop)}
                        onMouseLeave={() => setHoveredShop(null)}
                        onClick={() => handleShopClick(shop)}
                      >
                        <div className="w-10 h-10 relative bg-gray-100 rounded flex items-center justify-center">
                          {shop.file ? (
                            <Image
                              src={getImageSrc(shop.file)}
                              alt={getShopName(shop)}
                              fill
                              className="object-cover rounded"
                            />
                          ) : (
                            <span className="text-gray-500 text-xs">No Icon</span>
                          )}
                        </div>
                        <span className="font-medium text-gray-900">
                          {getShopName(shop)}
                        </span>
                      </Link>
                    ))
                  )}
                </div>
              </div>

              {/* Right Section - Promotional Content */}
              <div>
                {isLoading ? (
                  <div className="space-y-3">
                    <div className="w-32 h-32 bg-gray-200 rounded-[10px] animate-pulse"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-full"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                ) : error ? (
                  <div className="text-center text-red-500 py-8">
                    <p>{error}</p>
                  </div>
                ) : (
                  <div>
                    <div className="w-full h-48 relative mb-3 bg-gray-100 rounded-[20px] flex items-center justify-center overflow-hidden">
                      {(hoveredShop || shops[0]).photo ? (
                        <Image
                          src={getImageSrc((hoveredShop || shops[0]).photo)}
                          alt="Shop promotion"
                          fill
                          className="object-cover rounded-[20px]"
                        />
                      ) : (
                        <span className="text-gray-500">No Image</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {getShopDescription(hoveredShop || shops[0]) ||
                        "Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor. Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderShopsDropdown;