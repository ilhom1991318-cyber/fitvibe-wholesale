"use client";
import { Button } from "@/components/ui/button";
import React, {useEffect, useRef, useState} from "react";
import ProductCard from "./product-card";
import { getProducts } from "@/lib/api/getProducts";
import { Product } from "@/types/products";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams, useSearchParams } from "next/navigation";
import {useLocale, useTranslations} from "next-intl";
import SortDropdown from "./sort-dropdown";
import {get} from "lodash";
import {useSystem} from "@/context/system-context";

const ProductsList = ({activeCategory}:{activeCategory: any}) => {
  const t = useTranslations("");
  const locale = useLocale();
  const loaderRef = useRef(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState({
    current_page: 1,
    last_page: 1,
    total: 1
  });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const searchParams = useSearchParams();
  const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
  const { system } = useSystem();
  const selectedShop = get(system, 'selectedShop');

  const search = searchParams.get("_search");
  const categoryId = searchParams.get("filter[category_id]");
  const brandIds = searchParams.get("filter[brand_ids]");
  const price = searchParams.get("filter[price]");
  const sort = searchParams.get("sort");
  const ids = searchParams.get("ids");
  const categorySlug = params.slug;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const target = entries[0];
      if (target.isIntersecting && !loading) {
        setPage(page + 1)
      }
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    setPage(1)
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
        search:search,
        is_wholesale: 1,
        shop_id: get(selectedShop, 'id'),
        _ids: ids
      },
      include: "file,brand,categories,translate",
      limit: 32,
      sort: sort ? sort : "-id",
      page: 1
    })
      .then((res) => {
        setProducts(res.data || [])
        setMeta({
          current_page: res.current_page,
          last_page: res.last_page,
          total: res.total
        })
      })
      .finally(() => setLoading(false));
  }, [categoryId, brandIds, price, categorySlug, search, sort]);

  useEffect(() => {
    if(page > 1){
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
          search:search,
          is_wholesale: 1,
          shop_id: get(selectedShop, 'id'),
          _ids: ids
        },
        include: "file,brand,categories,translate",
        limit: 32,
        sort: sort ? sort : "-id",
        page: page
      })
          .then((res) => {
            setProducts(prev => {
              return [...prev, ...res.data]
            })
            setMeta({
              current_page: res.current_page,
              last_page: res.last_page,
              total: res.total
            })
          })
          .finally(() => setLoading(false));
    }
  }, [page]);

  return (
    <div className='mb-[30px]'>
      <div className='font-semibold text-[20px]'>
        {get(activeCategory, `name_${locale}`)}
      </div>

      {search && (
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 shadow-sm flex items-center justify-between">
            <div className="text-gray-700 text-md">
              <span className="font-semibold text-gray-900">Поиск по:</span> <span className="italic">{search}</span>
            </div>
            <div className="text-gray-700 text-md">
              Найдено результатов: <span className="font-semibold text-gray-900">{products.length}</span>
            </div>
          </div>
      )}

      {/*<Search className="mb-5" />*/}

      <div className="flex items-center justify-between mb-5">
        {locale === 'uz' && (
            <span className="font-medium text-base leading-[100%] text-primary">
              {products.length
                  ? `1-${products.length} dan ${meta.total} ta mahsulot`
                  : t("No results")}
            </span>
        )}
        {locale === 'ru' && (
            <span className="font-medium text-base leading-[100%] text-primary">
              {products.length
                  ? `Результаты 1-${products.length} из ${meta.total}`
                  : t("No results")}
            </span>
        )}
        {locale === 'en' && (
            <span className="font-medium text-base leading-[100%] text-primary">
              {products.length
                  ? `1-${products.length} of ${meta.total} results`
                  : t("No results")}
            </span>
        )}

        <div>
          <SortDropdown />
        </div>
      </div>

      <ul className="grid grid-cols-4 max-[1400px]:grid-cols-3 gap-[21px_27px]">
        {products.length > 0 && products.map((product) => (
            <li key={product.id}>
              <ProductCard item={product}/>
            </li>
        ))}

        {loading && (
            Array.from({ length: 4 }).map((_, i) => (
                <li key={i}>
                  <Skeleton className="h-[340px] rounded-[18px] w-full" />
                </li>
            ))
        )}
      </ul>

      {(meta.last_page > meta.current_page) && (
          <div className="mb-[137px] flex items-center justify-center">
            <div ref={loaderRef}></div>
          </div>
      )}
    </div>
  );
};

export default ProductsList;
