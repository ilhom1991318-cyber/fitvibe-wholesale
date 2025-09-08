import { ApiResponse, TParams } from "@/types/api";
import { getAll, getWithoutPagination } from "./api";
import { Shop } from "@/types/shops";
import queryBuilder from "../queryBuilder";

export const getShops = async (
  params: TParams | void
): Promise<ApiResponse<Shop>> => {
  const response = await getAll<Shop>(queryBuilder("/shops", params || {}));
  return response;
};

export const getAllShops = async (
  params: TParams | void
): Promise<{ data: Shop[] }> => {
  const response = await getWithoutPagination<{ data: Shop[] }>(
    queryBuilder("/shops", { 
      ...params, 
      include: "file,photo",
      limit: 1000 
    })
  );
  return response;
};
