import { ApiResponse, TParams } from "@/types/api";
import { getAll, getWithoutPagination } from "./api";
import queryBuilder from "@/lib/queryBuilder";
import { Review, ReviewCounts } from "@/types/reviews";

export const getReviews = async (
  params: TParams | void
): Promise<ApiResponse<Review>> => {
  const response = await getAll<Review>(queryBuilder("/reviews", params || {}));
  return response;
};

export const getReviewsCounts = async (
  product_id: number,
  params: TParams | void
): Promise<ReviewCounts> => {
  const response = await getWithoutPagination<ReviewCounts>(
    queryBuilder(`/reviews/products/${product_id}`, params || {})
  );
  return response;
};
