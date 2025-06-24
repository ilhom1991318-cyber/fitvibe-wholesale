import { ApiResponse, TParams } from "@/types/api";
import { getAll, getWithoutPagination } from "./api";
import { Brend } from "@/types/brends";
import queryBuilder from "../queryBuilder";

export const getBrends = async (
  params: TParams | void
): Promise<ApiResponse<Brend>> => {
  const response = await getAll<Brend>(queryBuilder("/brands", params ?? {}));
  return response;
};

export const getAllBrands = async (
  params: TParams | void
): Promise<Brend[]> => {
  const response = await getWithoutPagination<Brend[]>(
    queryBuilder("/brands", params ?? { limit: 1000 })
  );
  return response;
};
