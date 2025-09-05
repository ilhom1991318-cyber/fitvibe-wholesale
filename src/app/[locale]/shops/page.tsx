"use client";
import React, {useEffect, useState} from "react";
import {getAllShops} from "@/lib/api/shops";
import {Shop} from "@/types/shops";
import {useLocale, useTranslations} from "next-intl";
import Image from "next/image";
import Link from "next/link";
import {useSystem} from "@/context/system-context";
import {ArrowLeft} from "lucide-react";
import {useRouter} from "next/navigation";
import ShopsGrid from "./components/ShopsGrid";
import FooterMobile from "@/components/footer/footer-mobile";
import HeaderMobile from "@/components/header/header-mobile";

const ShopsPage = () => {
    const t = useTranslations();
    const locale = useLocale();
    const {setSelectedShop} = useSystem();
    const router = useRouter();
    const [shops, setShops] = useState<Shop[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
            router.push(`/products`);
        }else{
            router.push(`/`);
        }
    };

    return (
        <div className="">
            <HeaderMobile/>
            {/* Mobile Content */}
            <div className="p-4 md:hidden">
                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 animate-pulse">
                                <div className="flex items-start gap-4">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                                    <div className="flex-1">
                                        <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 text-center">
                        <p className="text-red-500">{error}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div
                            onClick={() => handleShopClick(null)}
                            className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                {/* Shop Icon */}
                                <div
                                    className="w-16 h-16 relative bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <img
                                        src={'/icons/short-logo.svg'}
                                        alt={"fitvibe"}
                                        className="object-cover rounded-full"
                                    />
                                </div>

                                {/* Shop Info */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                                        Fitvibe
                                    </h3>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mt-2">
                                Более 50 000 топовых товаров для здоровья и хорошего самочувствия от проверенных
                                брендов. Заказывайте их по лучшим ценам в рамках еженедельных предложений, с быстрой и
                                доступной доставкой, а также с вознаграждениями
                            </p>
                        </div>
                        {shops.map((shop) => (
                            <div
                                key={shop.id}
                                onClick={() => handleShopClick(shop)}
                                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    {/* Shop Icon */}
                                    <div
                                        className="w-16 h-16 relative bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        {shop.file ? (
                                            <Image
                                                src={getImageSrc(shop.file)}
                                                alt={getShopName(shop)}
                                                fill
                                                className="object-cover rounded-full"
                                            />
                                        ) : (
                                            <span className="text-gray-500 text-xs text-center">No Icon</span>
                                        )}
                                    </div>

                                    {/* Shop Info */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                                            {getShopName(shop)}
                                        </h3>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mt-2">
                                    {getShopDescription(shop) ||
                                        "Explore our collection of high-quality products designed to enhance your lifestyle and meet your needs."}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && !error && shops.length === 0 && (
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 text-center">
                        <p className="text-gray-500">No shops available at the moment.</p>
                    </div>
                )}
            </div>

            {/* Desktop Content */}
            <div className="hidden md:block mt-5">
                <div className="container mx-auto px-6 py-8">
                    <ShopsGrid shops={shops} isLoading={isLoading} error={error}/>
                </div>
            </div>

            <FooterMobile/>
        </div>
    );
};

export default ShopsPage;
