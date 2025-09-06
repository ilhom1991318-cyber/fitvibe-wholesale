"use client";
import React from "react";
import { Shop } from "@/types/shops";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useSystem } from "@/context/system-context";
import { useRouter } from "next/navigation";

interface ShopsGridProps {
  shops: Shop[];
  isLoading: boolean;
  error: string | null;
}

const ShopsGrid: React.FC<ShopsGridProps> = ({ shops, isLoading, error }) => {
  const locale = useLocale();
  const { setSelectedShop } = useSystem();
  const router = useRouter();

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
    if(shop){
      router.push(`/shop/${shop.id}`);
    }else{
      router.push(`/`);
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 animate-pulse">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="space-y-2 w-full">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  if (shops.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
        <p className="text-gray-500 text-lg">No shops available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
          onClick={() => handleShopClick(null)}
          className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 cursor-pointer group"
      >
        <div className="flex flex-col items-center text-center">
          {/* Shop Icon */}
          <div className="w-20 h-20 relative bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
            <Image
                src={"/icons/short-logo.svg"}
                alt={"fitvibe"}
                className="object-contain"
                width={50}
                height={50}
            />
          </div>

          {/* Shop Info */}
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Fitvibe
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Более 50 000 топовых товаров для здоровья и хорошего самочувствия от проверенных
            брендов. Заказывайте их по лучшим ценам в рамках еженедельных предложений, с быстрой и
            доступной доставкой, а также с вознаграждениями
          </p>
        </div>
      </div>
      {shops.map((shop) => (
        <div
          key={shop.id}
          onClick={() => handleShopClick(shop)}
          className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 cursor-pointer group"
        >
          <div className="flex flex-col items-center text-center">
            {/* Shop Icon */}
            <div className="w-20 h-20 relative bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
              {shop.file ? (
                <Image
                  src={getImageSrc(shop.file)}
                  alt={getShopName(shop)}
                  fill
                  className="object-cover rounded-full"
                />
              ) : (
                <span className="text-gray-500 text-sm text-center">No Icon</span>
              )}
            </div>

            {/* Shop Info */}
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {getShopName(shop)}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {getShopDescription(shop) ||
                "Explore our collection of high-quality products designed to enhance your lifestyle and meet your needs."}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShopsGrid;
