import api from "./axios";
import { AxiosRequestConfig } from "axios";
import { ApiResponse } from "@/types/api";

export const getAll = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  const res = await api.get<ApiResponse<T>>(url, config);
  return res.data;
};

export const getAllWithoutPagination = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  const res = await api.get<T>(url, config);
  return res.data;
};
