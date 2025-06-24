// types/api.ts

export interface ApiResponse<T> {
  current_page: number;
  data: T[]; // Array of items (generic)
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number | string;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export type TParams = {
  fields?: object[];
  include?: string | string[];
  append?: string | string[];
  limit?: number;
  sort?: string | null;
  filter?: {
    [key: string]: number | string | boolean | [] | object | undefined | null;
  };
  page?: number | undefined | null;
  extra?: {
    [key: string]: number | string | boolean | [] | object | undefined | null;
  };
};

export type TMeta = {
  currentPage: number;
  pageCount: number;
  perPage: number;
  totalCount: number;
};

export type TMethod = "post" | "put" | "delete" | "patch" | "get";
export type TObject = Record<string, unknown>;
