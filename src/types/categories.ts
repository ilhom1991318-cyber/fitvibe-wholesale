import { File } from "./system";

export interface Category {
  id: number;
  name_ru: string;
  name_uz: string;
  name_en: string;
  slug: string;
  parent_id: unknown;
  file_id: unknown;
  sort: unknown;
  type: number;
  status: number;
  created_at: string;
  updated_at: string;
  children: Category[] | undefined;
  file: File;
  pivot: Pivot;
}

export interface Pivot {
  product_id: number;
  category_id: number;
}
