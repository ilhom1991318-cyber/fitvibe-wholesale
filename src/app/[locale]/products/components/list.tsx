"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { FaSort } from "react-icons/fa";
import ProductCard from "./product-card";
import Search from "@/components/ui/search";
import { getProducts } from "@/lib/api/getProducts";
import { Product } from "@/types/products";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams, useSearchParams } from "next/navigation";

const ProductsList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();

  const categoryId = searchParams.get("filter[category_id]");
  const brandIds = searchParams.get("filter[brand_ids]");
  const price = searchParams.get("filter[price]");
  const categorySlug = params.slug;

  useEffect(() => {
    setLoading(true);
    getProducts({
      extra: {
        _l: "ru",
        _f: "json",
        categories: categoryId,
        brands: brandIds,
        min_price: price ? price.split(",")[0] : undefined,
        max_price: price ? price.split(",")[1] : undefined,
        category: categorySlug,
      },
      include: "file,brand,categories,translate",
      limit: 20,
      sort: "-id",
    })
      .then((res) => setProducts(res.data || []))
      .finally(() => setLoading(false));
  }, [categoryId, brandIds, price, categorySlug]);

  return (
    <div>
      <Search className="mb-5" />

      <div className="flex items-center justify-between mb-5">
        <span className="font-medium text-base leading-[100%] text-primary">
          {products.length
            ? `1-${products.length} of ${products.length} results`
            : "No results"}
        </span>
        <Button
          variant={"outline"}
          size={"lg"}
          className="border-[#1417214d] cursor-pointer rounded-[27px]"
        >
          Ascending
          <FaSort />
        </Button>
      </div>

      <ul className="grid grid-cols-4 max-[1400px]:grid-cols-3 gap-[21px_27px]">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <li key={i}>
                <Skeleton className="h-[340px] rounded-[18px] w-full" />
              </li>
            ))
          : products.map((product) => (
              <li key={product.id}>
                <ProductCard
                  id={product.id}
                  name={product.translate?.name || product.name}
                  price={product.price as string}
                  image={
                    product.file?.thumbnails?.normal?.src ||
                    product.file?.thumbnails?.small?.src ||
                    product.file?.thumbnails?.icon?.src ||
                    "/images/product.png"
                  }
                />
              </li>
            ))}
      </ul>

      <div className="mb-[137px] flex items-center justify-center">
        <Button
          variant="outline"
          className="w-[144px] h-[55px] mt-[28px] rounded-[27px] text-[21px] font-medium leading-[100%] text-[#141721] cursor-pointer"
        >
          Load more
        </Button>
      </div>
    </div>
  );
};

export default ProductsList;
