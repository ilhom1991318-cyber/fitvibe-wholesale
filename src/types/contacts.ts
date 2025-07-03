export interface ContactAddress {
  id: number;
  region_id: number;
  address_ru: string;
  address_uz: string | null;
  address_en: string | null;
  name_ru: string;
  name_uz: string | null;
  name_en: string | null;
  phone1: string;
  phone2: string | null;
  lat: string;
  lng: string;
  created_at: string;
  updated_at: string;
  storage_id: string | null | number;
}
