export interface Shop {
  id: number;
  template_type: number;
  name: string;
  name_ru: string;
  name_uz: string;
  name_en: string;
  slug: string;
  enabled_cashback?: number;
  file?: {
    thumbnails?: {
      small?: {
        src: string;
      };
    };
  } | string;
  photo?: {
    thumbnails?: {
      small?: {
        src: string;
      };
    };
  } | string;
  description?: string;
  description_ru?: string;
  description_uz?: string;
  description_en?: string;
  created_at: string;
  updated_at: string;
}
