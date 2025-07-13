import { ApiResponse } from "@/types/api";
import { getAll } from "./api";
import { Banner } from "@/types/banners";

export const getBanners = async (): Promise<ApiResponse<Banner>> => {
  const response = await getAll<Banner>(
    "/banners?filter[status]=1&include=fileUz,fileRu,fileEn,mobileFileUz,mobileFileRu,mobileFileEn&per_page=20&sort=sort&_f=json"
  );
  return response;
};
