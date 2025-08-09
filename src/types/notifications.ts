export interface Notification {
  id: number;
  headings: {
    uz: string;
    ru: string;
    en: string;
  };
  contents: {
    uz: string;
    ru: string;
    en: string;
  };
  type: string;
  read_at: string | null;
  is_viewed: number;
  created_at: string;
  updated_at: string;
}

export interface NotificationResponse {
  data: Notification[];
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
  };
}