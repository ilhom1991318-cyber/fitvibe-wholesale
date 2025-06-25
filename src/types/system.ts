export type TLang = "uz" | "ru" | "en";

export interface File {
  id: number;
  title: string;
  description: string;
  slug: string;
  ext: string;
  file: string;
  folder: string;
  domain: string;
  user_id: number;
  folder_id: null | number;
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
