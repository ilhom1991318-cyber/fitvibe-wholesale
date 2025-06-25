import { ApiResponse, TParams } from "@/types/api";
import { getAll, getWithoutPagination } from "./api";
import queryBuilder from "@/lib/queryBuilder";
import { Category } from "@/types/categories";

export const getCategories = async (
  params: TParams | void
): Promise<ApiResponse<Category>> => {
  const response = await getAll<Category>(
    queryBuilder("/categories", params ?? {})
  );
  return response;
};

export const getCategoryBySlug = async (
  slug: string,
  params: TParams | void
): Promise<Category> => {
  const response = await getWithoutPagination<Category>(
    queryBuilder(`/categories/${slug}`, params ?? {})
  );
  return response;
};
