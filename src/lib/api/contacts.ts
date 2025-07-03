import { ApiResponse } from "@/types/api";
import { getAll } from "./api";
import { ContactAddress } from "@/types/contacts";

export const getStoreAddresses = async (): Promise<
  ApiResponse<ContactAddress>
> => {
  const response = await getAll<ContactAddress>("/contacts");
  return response;
};
