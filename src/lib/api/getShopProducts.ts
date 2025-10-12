import { ApiResponse, TParams } from "@/types/api";
import { getAll, getWithoutPagination } from "./api";
import { Product } from "@/types/products";
import queryBuilder from "../queryBuilder";
import { TLang } from "@/types/system";

export const getShopProducts = async (
  shopId: string | number,
  params: TParams | void
): Promise<ApiResponse<Product>> => {
  const baseParams = params || {};
  const response = await getAll<Product>(
    queryBuilder("/products", {
      ...baseParams,
      extra: {
        ...baseParams.extra,
          is_wholesale: 1,
        shop_id: shopId,
      }
    })
  );
  return response;
};

export const getSingleShopProduct = async (
  shopId: string | number,
  slug: string | number | undefined,
  lang: TLang = "ru"
): Promise<Product> => {
  const response = await getWithoutPagination<Product>(
    queryBuilder(`/products/${slug}`, {
      extra: {
        _l: lang,
        _f: "json",
        append: "quantity",
          is_wholesale: 1,
        shop_id: shopId,
      },
      include:
        "file,brand,options.option,categories,translate,promotionGroup,files,recommendedProducts.product.file,recommendedProducts.product.promotionGroup,recommendedProducts.product.translate",
      limit: 1,
    })
  );
  return response;
};
