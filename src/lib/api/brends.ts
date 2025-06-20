import { ApiResponse } from "@/types/api";
import { getAll } from "./api";
import { Brend } from "@/types/brends";

export const getBrends = async (): Promise<ApiResponse<Brend>> => {
  const response = await getAll<Brend>(
    "/brands?include=file&per_page=20&_f=json"
  );
  return response;
};
