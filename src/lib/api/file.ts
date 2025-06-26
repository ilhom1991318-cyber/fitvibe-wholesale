import api from "./axios";

export type FileThumbnail = {
  w: number;
  h: number;
  q: number;
  slug: string;
  src: string;
  path: string;
};

export type FileThumbnails = {
  icon?: FileThumbnail;
  small?: FileThumbnail;
  low?: FileThumbnail;
  normal?: FileThumbnail;
};

export type UploadedFile = {
  id: number;
  title: string;
  description: string;
  slug: string;
  ext: string;
  file: string;
  folder: string;
  folder_id: number | null;
  domain: string;
  user_id: number;
  path: string;
  size: number;
  updated_at: string;
  created_at: string;
  thumbnails: FileThumbnails;
};

/**
 * Upload a file to Lazana filemanager
 * @param file File to upload
 * @returns Array of UploadedFile objects
 */
export async function uploadFile(file: File): Promise<UploadedFile> {
  const formData = new FormData();
  formData.append("files", file);

  // Get token from localStorage
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const { data } = await api.post<UploadedFile>(
    "/filemanager/uploads?_f=json&_l=ru",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }
  );

  return data;
}
