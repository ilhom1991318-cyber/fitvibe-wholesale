export type BannerFile = {
  thumbnails?: {
    normal?: { src: string };
  };
  file?: string;
  domain?: string;
  folder?: string;
};

export type Banner = {
  id: number;
  file_uz?: BannerFile | null;
  file_ru?: BannerFile | null;
  file_en?: BannerFile | null;
  mobile_file_uz?: BannerFile | null;
  mobile_file_ru?: BannerFile | null;
  mobile_file_en?: BannerFile | null;
  link_uz?: string;
  link_ru?: string;
  link_en?: string;
};
