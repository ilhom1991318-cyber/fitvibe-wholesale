import api from "./axios";

export interface Category {
  id: number;
  name: string;
  name_uz?: string;
  name_ru?: string;
  name_en?: string;
  slug?: string;
  type?: number;
  file?: {
    path: string;
    thumbnails?: {
      small?: {
        src: string;
      };
    };
  };
}

export interface CategoriesResponse {
  data: Category[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export const getCategories = async (params?: {
  'filter[type]'?: number;
  _l?: string;
  per_page?: number;
  page?: number;
}): Promise<CategoriesResponse> => {
  const response = await api.get("/categories", { params });
  return response.data;
};

export const getCategoriesWithoutPagination = async (params?: {
  'type'?: string;
  'root'?: string;
  _l?: string;
  include?: string;
}): Promise<Category[]> => {
  const response = await api.get("/categories", {
    params: {
      ...params,
      per_page: 1000
    }
  });
  return response.data?.data || [];
};
