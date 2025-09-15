import { ApiResponse } from "@/types/api";
import { getAll } from "./api";

export interface Setting {
  id: number;
  slug: string;
  value: string;
  name: string;
  description?: string;
  type: string;
  status: number;
  created_at: string;
  updated_at: string;
}

export const getSettings = async (locale: string = 'ru'): Promise<ApiResponse<Setting>> => {
  const response = await getAll<Setting>(
    `/settings?per_page=100&_f=json&_l=${locale}`
  );
  return response;
};

export const getSettingBySlug = async (slug: string, locale: string = 'ru'): Promise<Setting | null> => {
  try {
    const response = await getSettings(locale);
    const setting = response.data.find(item => item.slug === slug);
    return setting || null;
  } catch (error) {
    console.error('Error fetching setting:', error);
    return null;
  }
};
