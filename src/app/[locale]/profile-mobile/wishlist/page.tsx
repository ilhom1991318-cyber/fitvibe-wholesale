"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "../../products/components/product-card";
import { getAll } from "@/lib/api/api";
import { useSystem } from "@/context/system-context";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

const WishlistPage = () => {
    const { system } = useSystem();
    const favorites = system.favorites || [];
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const t = useTranslations();
    const router = useRouter();

    // favorites o‘zgarsa, productlarni olish
    useEffect(() => {
        if (!favorites.length) {
            setLoading(false);
            setProducts([]);
            return;
        }
        setLoading(true);
        getAll<any>(
            `/products?_ids=${favorites.join(
                ","
            )}&include=file,brand,promotionGroup,categories,translate`
        )
            .then((data) => {
                setProducts(data?.data || []);
            })
            .finally(() => setLoading(false));
    }, [favorites]);

    // Loading placeholderlar
    if (loading) {
        return (
            <div className="pb-16">
                <ul className="">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <li className="mb-5" key={idx}>
                            <div className="h-[400px] bg-gray-100 rounded-xl animate-pulse" />
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    // Bo‘sh bo‘lsa
    if (!products.length) {
        return (
            <div>
                <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                    <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                    <h2 className="text-base font-bold text-white">{t("Profile")}</h2>
                </div>
                <div className="mt-10 pb-16 text-center text-gray-400 text-lg">
                    {t("Wishlist empty")}
                </div>
            </div>
        );
    }

    // ProductCard orqali chiqarish
    return (
        <div>
            <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <h2 className="text-base font-bold text-white">{t("Profile")}</h2>
            </div>
            <div className="container !pt-4">
                <h1 className="mb-5 text-[21px] font-semibold">{t("Wishlist")}</h1>
                <div className="pb-16">
                    <ul className="">
                        {products.map((item) => (
                            <li className="mb-5" key={item.id}>
                                <ProductCard item={item} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default WishlistPage;
