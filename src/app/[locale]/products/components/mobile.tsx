"use client";
import HeaderSearch from "@/components/header/header-search";
import { useRouter } from "@/i18n/navigation";
import { ArrowLeft, Funnel, RefreshCcw, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import CategoryFilter from "../../categories";
import { useSystem } from "@/context/system-context";
import FooterMobile from "@/components/footer/footer-mobile";
import { TfiMenuAlt } from "react-icons/tfi";
import { LayoutGrid } from "lucide-react";
import { Product } from "@/types/products";
import { useParams, useSearchParams } from "next/navigation";
import { getProducts } from "@/lib/api/getProducts";
import ProductCard from "./product-card";
import axios from "axios";
import { cn } from "@/lib/utils";
import FilterModal from "@/components/FilterModal";

const ProductsMobile = () => {
    const router = useRouter();
    const t = useTranslations();
    const { system } = useSystem();
    const parent_categories = system.parent_categories;
    const [activeCategory, setActiveCategory] = useState<number | null>(null);

    const locale = useLocale();

    const [products, setProducts] = useState<Product[]>([]);
    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: 1,
        total: 1,
    });
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const searchParams = useSearchParams();
    const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();

    const search = searchParams.get("_search");
    const categoryId = searchParams.get("filter[category_id]");
    const brandIds = searchParams.get("filter[brand_ids]");
    const price = searchParams.get("filter[price]");
    const sort = searchParams.get("sort");
    const categorySlug = params.slug;

    useEffect(() => {
        setPage(1);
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
                search: search,
            },
            include: "file,brand,promotionGroup,categories,translate",
            limit: 20,
            sort: sort ? sort : "-id",
            page: 1,
        })
            .then((res) => {
                setProducts(res.data || []);
                setMeta({
                    current_page: res.current_page,
                    last_page: res.last_page,
                    total: res.total,
                });
                setHasMore(res.next_page_url !== null);
            })
            .finally(() => setLoading(false));
    }, [categoryId, brandIds, price, categorySlug, search, sort]);

    useEffect(() => {
        if (page > 1) {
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
                    search: search,
                },
                include: "file,brand,promotionGroup,categories,translate",
                limit: 20,
                sort: sort ? sort : "-id",
                page: page,
            })
                .then((res) => {
                    setProducts((prev) => {
                        return [...prev, ...res.data];
                    });
                    setMeta({
                        current_page: res.current_page,
                        last_page: res.last_page,
                        total: res.total,
                    });
                    setHasMore(res.next_page_url !== null);
                })
                .finally(() => setLoading(false));
        }
    }, [page]);

    const handleLoadMore = () => {
        if (hasMore && !loading) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    const [isGridIcon, setIsGridIcon] = useState(false); // State to toggle icon

    const handleIconToggle = () => {
        setIsGridIcon((prev) => !prev); // Toggle the icon state
    };

    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    const handleOpenFilterModal = () => {
        setIsFilterModalOpen(true);
    };

    const handleCloseFilterModal = () => {
        setIsFilterModalOpen(false);
    };

    const handleApplyFilters = () => {
        // Add logic to apply filters
        console.log("Filters applied");
        setIsFilterModalOpen(false);
    };

    return (
        <div className="min-[1100px]:hidden">
            <div className="sticky top-0 w-full z-10 p-[13px_16px] flex items-center gap-[15px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <HeaderSearch />
            </div>

            <div className="container !pt-2.5">
                <h3 className="mb-[15px] text-[21px] font-bold">Sports</h3>

                <h4>{t("Shop by category")}</h4>
            </div>
            <CategoryFilter
                items={parent_categories}
                {...{ activeCategory, setActiveCategory }}
            />

            <div className="container">
                <div className="my-[15px] h-[1px] bg-[#e4e7e9]"></div>

                <div className="mb-[15px] flex items-center gap-[15px]">
                    <div
                        className="size-[37px] flex items-center justify-center rounded-full bg-[#f7f8f7] cursor-pointer"
                        onClick={handleIconToggle} // Add click handler
                    >
                        {isGridIcon ? (
                            <LayoutGrid size={21} strokeWidth={1} />
                        ) : (
                            <TfiMenuAlt size={21} strokeWidth={0.01} />
                        )}
                    </div>

                    <span className="font-medium text-sm text-[#141721]">
                        123 Results
                    </span>

                    <button
                        className="ml-auto p-[15px_16px] flex items-center gap-[5px] text-[#141721] font-medium text-sm border border-[#1417214D] rounded-[27px] leading-0"
                        onClick={handleOpenFilterModal}
                    >
                        <Funnel size={16} />
                        <span>Filters</span>
                    </button>
                </div>

                <div className="flex items-center flex-wrap gap-[10px] pb-[15px] border-b">
                    <button className="text-[#FF385C] font-medium text-sm">
                        Clear all
                    </button>

                    <button className="p-[10px_8px] flex items-center bg-[#F7F8F7] rounded-[20px]">
                        <span className="text-[#111111] font-medium text-[12px]">
                            Optimum Nutrition
                        </span>
                        <X size={16} className="ml-[8px]" />
                    </button>
                    <button className="p-[10px_8px] flex items-center bg-[#F7F8F7] rounded-[20px]">
                        <span className="text-[#111111] font-medium text-[12px]">
                            Ascending
                        </span>
                        <X size={16} className="ml-[8px]" />
                    </button>
                </div>
            </div>

            <div className="container">
                <ul className={cn("mb-[15px]", isGridIcon && "grid grid-cols-2")}>
                    {products.length > 0 &&
                        products.map((product, index) => (
                            <li
                                key={`${product.id}-${index}`} // Combine id and index to ensure uniqueness
                                className={cn("py-[15px] border-b", isGridIcon && "even:border-l")}
                            >
                                <ProductCard
                                    item={product}
                                    className={cn(isGridIcon ? "border-none" : "flex-row items-center border-none [&_.product-image-wrapper]:shrink-0")}
                                />
                            </li>
                        ))}
                </ul>

                {hasMore && (
                    <button
                        className={`w-full mb-[15px] py-[14px] flex items-center justify-center gap-[6px] border border-[#1417214D] rounded-[54px] ${loading ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                        onClick={handleLoadMore}
                        disabled={loading}
                    >
                        <RefreshCcw size={16} />
                        <span className="text-sm text-[#141721]">
                            {loading ? "Loading..." : "Load more"}
                        </span>
                    </button>
                )}
            </div>

            <FooterMobile />

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={handleCloseFilterModal}
                onApply={handleApplyFilters}
            />
        </div>
    );
};

export default ProductsMobile;
