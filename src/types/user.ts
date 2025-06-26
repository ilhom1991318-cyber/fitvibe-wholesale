export type Role = {
  id: number;
  user_id: number;
  role: string;
};

export type User = {
  id: number;
  name: string;
  file_id: number | null;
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
