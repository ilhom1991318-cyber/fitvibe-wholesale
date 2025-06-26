import { User } from "@/types/user";
import api from "./axios";
import { ProfileFormData } from "@/app/[locale]/profile/page";

/**
 * Upload a file to Lazana filemanager
 * @param file File to upload
 * @returns Array of UploadedFile objects
 */
export async function updateUser(values: ProfileFormData): Promise<User> {
  const { data } = await api.put<User>(
    "profile/update-me?&_f=json&_l=ru",
    values
  );

  return data;
}
