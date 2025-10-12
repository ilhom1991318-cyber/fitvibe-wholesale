import { ApiResponse } from "@/types/api";
import { getAll } from "./api";
import { Banner } from "@/types/banners";

export const getBanners = async (shop_id?: number | string): Promise<ApiResponse<Banner>> => {
  let url = "/banners?is_wholesale=1&filter[status]=1&include=fileUz,fileRu,fileEn,mobileFileUz,mobileFileRu,mobileFileEn&per_page=20&sort=sort&_f=json";

  if (shop_id) {
    url += `&shop_id=${shop_id}`;
  }

  const response = await getAll<Banner>(url);
  return response;
};
