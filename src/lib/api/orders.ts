import { ApiResponse, TParams } from "@/types/api";
import { getAll } from "./api";
import { Order } from "@/types/orders";
import queryBuilder from "../queryBuilder";

export const getOrders = async (
  params: TParams | void
): Promise<ApiResponse<Order>> => {
  // Get token from localStorage
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const response = await getAll<Order>(
    queryBuilder("/profile/orders", params || {}),
    {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }
  );
  return response;
};
