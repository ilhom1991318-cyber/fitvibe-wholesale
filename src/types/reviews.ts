import { User } from "./user";

export interface Review {
  id: number;
  user_id: number;
  user: User;
  product_id: number;
  order_good_id: number;
  rating: number;
  status: number;
  review: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewCounts {
  "1": number;
  "2": number;
  "3": number;
  "4": number;
  "5": number;
}
