"use client";
import { useRouter, useSearchParams } from "next/navigation";
import qs from "qs";

/**
 * Returns a function to update any filter key in the query string.
 * Usage: updateFilterQuery("category_id", 123) or updateFilterQuery("brand_id", undefined)
 */
export function useUpdateFilterQuery() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilterQuery(key: string, value?: string | number) {
    const queryObj = qs.parse(searchParams.toString(), {
      ignoreQueryPrefix: true,
    });

    if (
      !queryObj.filter ||
      typeof queryObj.filter !== "object" ||
      Array.isArray(queryObj.filter)
    ) {
      queryObj.filter = {};
    }

    if (value !== undefined && value !== null && value !== "") {
      (queryObj.filter as Record<string, string | number>)[key] = value;
    } else {
      delete (queryObj.filter as Record<string, string | number>)[key];
    }

    const newQuery = qs.stringify(queryObj, {
      addQueryPrefix: true,
      encode: false,
    });
    router.replace(newQuery || "?");
  }

  return updateFilterQuery;
}
