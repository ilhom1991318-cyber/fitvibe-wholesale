import { ApiResponse } from "@/types/api";
import { getAll } from "./api";
import { Advantage } from "@/types/advantages";

export const getAdvantages = async (): Promise<ApiResponse<Advantage>> => {
  const response = await getAll<Advantage>(
    "/advantages?include=file&root=1&sort=sort&_f=json"
  );
  return response;
};
