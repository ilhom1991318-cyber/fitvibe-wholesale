'use client';
import React, { useEffect, useState } from "react";
// import Search from "@/components/ui/search";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { getAllBrands } from "@/lib/api/brends";
import { Brend } from "@/types/brends";
import { useUpdateFilterQuery } from "@/lib/useUpdateFilterQuery";
import {useTranslations} from "next-intl";
import { useSearchParams } from "next/navigation";
import {useSystem} from "@/context/system-context";
import get from "lodash/get";

const BrandsFilter = ({ locale }: { locale: "uz" | "ru" | "en" }) => {
  const searchParams = useSearchParams();
  const brandIdsParam = searchParams.get("filter[brand_ids]");
  const brandIds = brandIdsParam ? brandIdsParam.split(",") : [];
  const brandIdsNumber = brandIds.length > 0
      ? brandIds.reduce<number[]>((prev, curr) => [...prev, Number(curr)], [])
      : [];

  const t = useTranslations("");

  const updateFilterQuery = useUpdateFilterQuery();
  const [brends, setBrends] = useState<Brend[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedBrandIds, setSelectedBrandIds] = useState<number[]>([...brandIdsNumber]);

  const { system } = useSystem();
  const selectedShop = get(system, 'selectedShop');

  useEffect(() => {
    setLoading(true);
    getAllBrands({ limit: 1000, sort: `name_${locale}`, extra: {is_wholesale: 1, shop_id: get(selectedShop, 'id')} })
      .then((response) => setBrends(response || []))
      .catch((error) => {
        console.error("Error fetching brands:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    updateFilterQuery("brand_ids", selectedBrandIds.join(","));
  }, [selectedBrandIds]);

  // Show only first 10 brands unless "showAll" is true
  const visibleBrends = showAll ? brends : brends.slice(0, 10);

  return (
    <div>
      {/*<Search className="mb-[15px] mt-[15px]" />*/}
      <div className='mt-[15px]'>
        {loading ? (
          <span>Loading...</span>
        ) : (
          visibleBrends.map((brend) => (
            <label
              key={brend.id}
              className="mb-[15px] flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none"
                value={brend.id}
                checked={selectedBrandIds.includes(brend.id)}
                onCheckedChange={(checked) => {
                  const brandId = brend.id;
                  if (checked) {
                    setSelectedBrandIds((prev) => [...prev, brandId]);
                  } else {
                    setSelectedBrandIds((prev) =>
                      prev.filter((id) => id !== brandId)
                    );
                  }
                }}
              />
              <span className="text-[#000000e0] font-medium">
                {brend[`name_${locale}`]}
              </span>
            </label>
          ))
        )}
        {!showAll && brends.length > 10 && (
          <Button
            variant="ghost"
            className="text-[#126cc5] cursor-pointer"
            onClick={() => setShowAll(true)}
          >
            +{brends.length - 10} {t("more")}
          </Button>
        )}
      </div>
    </div>
  );
};

export default BrandsFilter;
