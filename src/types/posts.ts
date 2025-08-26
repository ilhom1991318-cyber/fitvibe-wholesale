import { Product } from "./products";
import { Category } from "./categories";

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image?: {
    path: string;
    thumbnails?: {
      small?: {
        src: string;
      };
      normal?: {
        src: string;
      };
    };
  };
  file?: {
    path: string;
    thumbnails?: {
      small?: {
        src: string;
      };
      normal?: {
        src: string;
      };
      low?: {
        src: string;
      };
    };
  };
  translate?: {
    title?: string;
    content?: string;
    excerpt?: string;
  };
  category?: Category;
  products?: Product[];
  created_at: string;
  updated_at: string;
  published_at?: string;
  status?: number;
}

export interface PostsResponse {
  data: Post[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}
