import { useRouter } from "@/i18n/navigation";
import { getWithoutPagination } from "@/lib/api/api";
import { Brend } from "@/types/brends";
import { get } from "lodash";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const SelectedBrands = () => {
    const locale = useLocale();
    const t = useTranslations();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [brands, setBrands] = useState<Brend[]>([]);

    useEffect(() => {
        // Fetch brands from the API
        getWithoutPagination<Brend[]>(
            "/brands?per_page=1000&sort=name_ru&t=1753094465489"
        )
            .then((response) => {
                setBrands(response || []);
            })
            .catch((error) => {
                console.error("Error fetching brands:", error);
            });
    }, []);

    const selectedBrandIds =
        searchParams.get("filter[brand_ids]")?.split(",") || [];
    const selectedBrands = brands.filter((brand) =>
        selectedBrandIds.includes(brand.id.toString())
    );

    return (
        <div className={selectedBrands.length > 0 ? 'mt-[15px]' : ''}>
            {selectedBrands.length > 0 && (
                <div className="flex items-center flex-wrap gap-[10px] pb-[15px] border-b">
                    <button
                        className="text-[#FF385C] font-medium text-sm"
                        onClick={() => {
                            const params = new URLSearchParams(searchParams.toString());
                            params.delete("filter[brand_ids]");
                            params.delete("filter[price]");
                            router.push(`?${params.toString()}`);
                        }}
                    >
                        {t("Clear all")}
                    </button>


                    {selectedBrands.map((brand) => (
                        <button
                            key={brand.id}
                            className="p-[10px_8px] flex items-center bg-[#F7F8F7] rounded-[20px]"
                            onClick={() => {
                                const params = new URLSearchParams(searchParams.toString());
                                const updatedBrandIds = selectedBrandIds.filter(
                                    (id) => id !== brand.id.toString()
                                );
                                if (updatedBrandIds.length > 0) {
                                    params.set("filter[brand_ids]", updatedBrandIds.join(","));
                                } else {
                                    params.delete("filter[brand_ids]");
                                }
                                router.push(`?${params.toString()}`);
                            }}
                        >
                            <span className="text-[#111111] font-medium text-[12px]">
                                {get(brand, `name_${locale}`, brand.name_ru)}
                            </span>
                            <X size={16} className="ml-[8px]" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SelectedBrands;
