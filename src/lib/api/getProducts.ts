import {ApiResponse, TParams} from "@/types/api";
import {getAll, getWithoutPagination} from "./api";
import {Product} from "@/types/products";
import queryBuilder from "../queryBuilder";
import {TLang} from "@/types/system";

export const getProducts = async (
    params: TParams | void
): Promise<ApiResponse<Product>> => {
    const response = await getAll<Product>(
        queryBuilder("/products", params || {})
    );
    return response;
};
export const getSingleProduct = async (
    slug: string | number | undefined,
    lang: TLang = "ru",
    shop_id?: number | string
): Promise<Product> => {
    const extraParams: any = {
        _l: lang,
        _f: "json",
        append: "quantity",
        is_wholesale: 1
    };

    // Add shop_id only if provided
    if (shop_id) {
        extraParams.shop_id = shop_id;
    }

    const response = await getWithoutPagination<Product>(
        queryBuilder(`/products/${slug}`, {
            extra: extraParams,
            include:
                "file,brand,options.option,categories,translate,promotionGroup,files,recommendedProducts.product.file,recommendedProducts.product.promotionGroup,recommendedProducts.product.translate",
            limit: 1,
        })
    );
    return response;
};
