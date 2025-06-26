import { File } from "./system";

export type Role = {
  id: number;
  user_id: number;
  role: string;
};

export type User = {
  id: number;
  name: string;
  file_id: number | null;
  file: File | null;
  addresses: Addresses;
  phone: string;
  type: string | null;
  status: number;
  birthday: string | null;
  payment_id: string;
  created_at: string;
  updated_at: string;
  token: string;
  role: Role;
};

export type Addresses = Address[];

export interface Address {
  id: number;
  user_id: number;
  address: string;
  lat: string;
  lng: string;
  is_default: number;
  created_at: string;
  updated_at: string;
}
