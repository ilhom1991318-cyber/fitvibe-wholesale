import { Brend } from "./brends";
import { Category } from "./categories";

export interface Product {
  wholesale_price: string;
  id: number;
  name: string;
  upc: string;
  file_id: number;
  parent_id: unknown;
  category_id: unknown;
  brand_id: number;
  color_id: unknown;
  price: string | number;
  status: number;
  slug: number;
  created_at: unknown;
  updated_at: string;
  ref_id: string;
  synced_at: number;
  parsed: number;
  quantity: number;
  file: File;
  files: File[];
  promotion_group: PromotionGroup;
  brand: Brend;
  categories: Category[];
  translate: Translate;
  recommended_products: RecommendedProduct[];
}

export interface RecommendedProduct {
  id: number;
  product_id: number;
  parent_product_id: number;
  discount_percent: string;
  sort: unknown;
  created_at: unknown;
  updated_at: unknown;
  name: string;
  slug: string;
  translate?: {
    name: string;
  };
  categories?: Array<{
    id: number;
    name_ru: string;
    name_en: string;
    name_uz: string;
    slug: string;
    parent_id: number;
    parent?: {
      id: number;
      name_ru: string;
      name_uz: string;
    };
  }>;
  product: Product;
}

export interface PromotionGroup {
  id: number;
  name: string;
  percent: string;
  start_date: number;
  end_date: number;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface File {
  id: number;
  title: string;
  description: string;
  slug: string;
  ext: string;
  file: string;
  folder: string;
  domain: string;
  user_id: unknown;
  folder_id: unknown;
  path: string;
  size: number;
  created_at: string;
  updated_at: string;
  thumbnails: Thumbnails;
}

export interface Thumbnails {
  icon: Icon;
  small: Small;
  low: Low;
  normal: Normal;
}

export interface Icon {
  w: number;
  h: number;
  q: number;
  slug: string;
  src: string;
  path: string;
}

export interface Small {
  w: number;
  h: number;
  q: number;
  slug: string;
  src: string;
  path: string;
}

export interface Low {
  w: number;
  h: number;
  q: number;
  slug: string;
  src: string;
  path: string;
}

export interface Normal {
  w: number;
  h: number;
  q: number;
  slug: string;
  src: string;
  path: string;
}

export interface Translate {
  id: number;
  translate_id: number;
  name: string;
  description?: string;
  lang: number;
  created_at: unknown;
  updated_at: unknown;
  recommendations_for_use?: string;
  ingredients?: string;
  warnings?: string;
  disclaimer?: string;
}
