"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "../../products/components/product-card";
import { getAll } from "@/lib/api/api";
import { useSystem } from "@/context/system-context";
import { useTranslations } from "next-intl";

const WishlistPage = () => {
  const { system } = useSystem();
  const favorites = system.favorites || [];
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const t = useTranslations();

  // favorites o‘zgarsa, productlarni olish
  useEffect(() => {
    if (!favorites.length) {
      setLoading(false);
      setProducts([]);
      return;
    }
    setLoading(true);
    getAll<any>(
      `/products?_ids=${favorites.join(",")}&include=file,brand,promotionGroup,categories,translate`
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
        <ul className="grid grid-cols-4 max-[1400px]:grid-cols-3 gap-[21px_27px]">
          {Array.from({ length: 4 }).map((_, idx) => (
            <li key={idx}>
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
      <div className="pb-16 text-center text-gray-400 text-lg">
        {t("Wishlist empty")}
      </div>
    );
  }

  // ProductCard orqali chiqarish
  return (
    <div className="pb-16">
      <ul className="grid grid-cols-4 max-[1400px]:grid-cols-3 gap-[21px_27px]">
        {products.map((item) => (
          <li key={item.id}>
            <ProductCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WishlistPage;
