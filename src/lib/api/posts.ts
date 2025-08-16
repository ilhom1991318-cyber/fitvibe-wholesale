import api from "./axios";
import { PostsResponse } from "@/types/posts";

export const getPosts = async (params?: {
  sort?: string;
  per_page?: number;
  page?: number;
}): Promise<PostsResponse> => {
  const response = await api.get("/posts", { params });
  return response.data;
};

export const getPostsWithoutPagination = async (params?: {
  sort?: string;
  include?: string;
  _l?: string;
}): Promise<PostsResponse['data']> => {
  try {
    const response = await api.get("/posts", {
      params: {
        ...params,
        per_page: 1000 // Katta raqam beramiz pagination o'chirish uchun
      }
    });
    return response.data?.data || [];
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
};
