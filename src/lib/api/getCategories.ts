import { ApiResponse, TParams } from "@/types/api";
import { getAll } from "./api";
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
