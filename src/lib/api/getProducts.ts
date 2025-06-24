import { ApiResponse, TParams } from "@/types/api";
import { getAll } from "./api";
import { Product } from "@/types/products";
import queryBuilder from "../queryBuilder";

export const getProducts = async (
  params: TParams | void
): Promise<ApiResponse<Product>> => {
  const response = await getAll<Product>(
    queryBuilder("/products", params ?? {})
  );
  return response;
};
