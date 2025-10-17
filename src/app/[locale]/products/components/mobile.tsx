"use client";
import HeaderSearch from "@/components/header/header-search";
import { useRouter } from "@/i18n/navigation";
import { ArrowLeft, Funnel, RefreshCcw, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import React, {useEffect, useRef, useState} from "react";
import CategoryFilter from "../../categories";
import FooterMobile from "@/components/footer/footer-mobile";
import { TfiMenuAlt } from "react-icons/tfi";
import { LayoutGrid } from "lucide-react";
import { Product } from "@/types/products";
import { useParams, useSearchParams } from "next/navigation";
import { getProducts } from "@/lib/api/getProducts";
import ProductCard from "./product-card";
import { cn } from "@/lib/utils";
import FilterModal from "@/components/FilterModal";
import { get } from "lodash";
import SelectedBrands from "./SelectedBrands";
import { getCategoryBySlug } from "@/lib/api/getCategories";
import { Category } from "@/types/categories";
import {useSystem} from "@/context/system-context";
import DownloadApp from "@/components/header/download-app";

const ProductsMobile = () => {
    const router = useRouter();
    const t = useTranslations();
    const [categories, setCategories] = useState([]);
    const { system } = useSystem();
    const selectedShop = get(system, 'selectedShop');
    const loaderRef = useRef(null);

    const locale = useLocale();

    const [activeCategory, setActiveCategory] = useState<Category | null>(null);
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
        if(categorySlug){
            getCategoryBySlug(categorySlug, {
                include: "children",
                extra: {
                    is_wholesale: 1,
                    shop_id: get(selectedShop, 'id')
                }
            })
                .then((res) => {
                    setActiveCategory(res);
                    setCategories(res.children || []);
                })
                .catch((error) => {
                    console.error("Error fetching category by slug:", error);
                });
        }
    }, [categorySlug]);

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
                is_wholesale: 1,
                shop_id: get(selectedShop, 'id'),
                _ids: ids
            },
            include: "file,brand,categories,translate",
            limit: 32,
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
                    is_wholesale: 1,
                    shop_id: get(selectedShop, 'id'),
                    _ids: ids
                },
                include: "file,brand,categories,translate",
                limit: 32,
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

    const handleCategoryChange = (category: Category) => {
        router.push(`/products/${category.slug}`);
    };

    return (
        <div className="relative min-[1100px]:hidden [&_.categories-subtitle]:hidden">
            <DownloadApp/>
            <div className="sticky top-0 w-full z-10 p-[13px_16px] flex items-center gap-[15px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <HeaderSearch />
            </div>

            <div className="container !pt-2.5">
                <h3 className="mb-[15px] text-[21px] font-bold">
                    {get(activeCategory, `name_${locale}`, t("All categories"))}
                </h3>

                <h4 className="categories-subtitle mb-[15px] font-semibold text-base leading-[1]">
                    {t("Shop by category")}
                </h4>
            </div>

            <CategoryFilter
                items={categories}
                onCategoryChange={handleCategoryChange}
            />

            <div className="container">
                <div className="mt-[15px] h-[1px] bg-[#e4e7e9]"></div>
            </div>

            <div className="sticky w-full top-[74px] py-[15px] px-5 flex items-center gap-[15px] z-[9] bg-white shadow-md">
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
                    {meta.total} {t("Results")}
                </span>

                <button
                    className="ml-auto p-[15px_16px] flex items-center gap-[5px] text-[#141721] font-medium text-sm border border-[#1417214D] rounded-[27px] leading-0"
                    onClick={handleOpenFilterModal}
                >
                    <Funnel size={16} />
                    <span>{t("Filters")}</span>
                </button>
            </div>

            <div className="container"><SelectedBrands /></div>

            <div className="container">
                <ul className={cn("mb-[15px]", isGridIcon && "grid grid-cols-2")}>
                    {products.length > 0 &&
                        products.map((product, index) => (
                            <li
                                key={`${product.id}-${index}`} // Combine id and index to ensure uniqueness
                                className={cn(
                                    "py-[15px] border-b",
                                    isGridIcon && "even:border-l"
                                )}
                            >
                                <ProductCard
                                    item={product}
                                    className={cn(
                                        isGridIcon
                                            ? "border-none"
                                            : "flex-row items-center border-none [&_.product-image-wrapper]:shrink-0"
                                    )}
                                />
                            </li>
                        ))}
                </ul>

                {hasMore && (
                    <button
                        ref={loaderRef}
                        type="button"
                        className={`btn--loading w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full`}
                    >
                        Loading
                    </button>
                )}
            </div>

            <FooterMobile />

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={handleCloseFilterModal}
                onApply={() => {
                    setIsFilterModalOpen(false);
                }}
            />
        </div>
    );
};

export default ProductsMobile;
