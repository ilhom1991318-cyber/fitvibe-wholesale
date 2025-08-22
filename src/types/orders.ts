export interface Order {
  id: number;
  billz_cashback: number;
  referral_cashback: number;
  user_id: number;
  phone: string;
  name: string;
  surname: unknown;
  payment_type: number;
  delivery_type: number;
  goods_price: string;
  delivery_price: string;
  discount_price: string;
  promotion_code_price: string;
  total_price: number;
  type: number;
  is_payed: number;
  status: number;
  ref_status: unknown;
  created_at: string;
  updated_at: string;
  address_id?: number;
  branch_id?: number;
  goods: Good[];
  branch?: Branch;
  address?: Address;
}

export interface Good {
  id: number;
  order_id: number;
  product_id: number;
  price: string;
  quantity: string;
  created_at: string;
  updated_at: string;
  discount_price: string;
  product: Product;
}

export interface Product {
  id: number;
  name: string;
  upc: string;
  file_id: number;
  category_id: unknown;
  brand_id: number;
  color_id: unknown;
  price: string;
  status: number;
  created_at: unknown;
  updated_at: string;
  ref_id: string;
  synced_at: number;
  parsed: number;
  slug: string;
  group_id: unknown;
  promotion_group_id: unknown;
  quantity: number;
  file: File;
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

export interface Branch {
  id: number;
  region_id: number;
  address_ru: string;
  address_uz: unknown;
  address_en: unknown;
  name_ru: string;
  name_uz: unknown;
  name_en: unknown;
  phone1: string;
  phone2: unknown;
  lat: string;
  lng: string;
  created_at: string;
  updated_at: string;
  storage_id: unknown;
}

export interface Address {
  id: number;
  user_id: number;
  address: string;
  lat: string;
  lng: string;
  is_default: unknown;
  created_at: string;
  updated_at: string;
}
