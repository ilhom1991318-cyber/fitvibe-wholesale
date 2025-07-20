"use client";
import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FaRegTrashAlt } from "react-icons/fa";
import { AiOutlineEdit } from "react-icons/ai";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useUser } from "@/context/user-context";
import { get } from "lodash";
import { UploadedFile, uploadFile } from "@/lib/api/file";
import { updateUser } from "@/lib/api/user";
import AddressForm from "./address-form";
import { toast } from "react-toastify";
import { Address, useSystem } from "@/context/system-context";
import { Eye, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import api from "@/lib/api/axios";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useTranslations } from "next-intl";

const uzbekPhoneSchema = z
  .string()
  .regex(
    /^\+998\d{9}$/,
    "Phone number must start with +998 and be 13 digits long"
  );

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  file_id: z.number().optional(),
  phonenumber: uzbekPhoneSchema,
  address: z.string().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

const Page = () => {
  const t = useTranslations("");
  const { user } = useUser();
  const { system, setSystem } = useSystem();
  const userId = get(user, "id", null);
  const [file, setFile] = useState<UploadedFile | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [addressToView, setAddressToView] = useState<Address>(null);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      phonenumber: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        phonenumber: user.phone,
      });
      setFile(user.file || null);
    }
  }, [userId]);

  const onSubmit = (data: ProfileFormData) => {
    updateUser(data).then(() => {
      toast.success(t("Profile updated successfully"));
    });
  };

  const handleDeleteClick = (addressId: number) => {
    setAddressToDelete(addressId);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!addressToDelete) return;

    setDeleteLoading(true);
    try {
      await api.delete(`/profile/addresses/${addressToDelete}`);

      // Remove the address from the system context
      setSystem({
        ...system,
        addresses: system.addresses.filter(
          (addr) => addr.id !== addressToDelete
        ),
      });

      toast.success(t("Address deleted successfully"));
      setDeleteModalOpen(false);
      setAddressToDelete(null);
    } catch (error) {
      console.error("Error deleting address:", error);
      const errorMessage =
        error.response?.data?.message || t("Failed to delete address");
      toast.error(errorMessage);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setAddressToDelete(null);
  };

  const handleViewClick = (address) => {
    setAddressToView(address);
    setViewModalOpen(true);
  };

  return (
    <section>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex items-start gap-20"
        >
          <div className="max-w-[236px] w-full">
            <Avatar className="size-[236px] mb-3.5">
              <AvatarImage src="" alt="@shadcn" />
              <AvatarFallback className="flex items-end justify-center">
                <Image
                  src={
                    file
                      ? (file.thumbnails.normal?.src as string)
                      : "/images/avatar-fallback.png"
                  }
                  alt="Avatar fallback"
                  width={148}
                  height={195}
                  className="w-full h-full object-cover"
                />
              </AvatarFallback>
            </Avatar>

            <div className="flex items-center justify-center gap-3">
              <Button
                type="button"
                className="h-[39px] rounded-[27px] cursor-pointer"
                variant={"outline"}
                onClick={() => {
                  setFile(null);
                  form.setValue("file_id", undefined);
                }}
              >
                <FaRegTrashAlt />
                <span>{t("Remove")}</span>
              </Button>
              <Label htmlFor="picture">
                <div className="h-[39px] p-[10px_20px] flex items-center gap-[5px] rounded-[27px] cursor-pointer bg-[#ff385c] text-white">
                  <AiOutlineEdit />
                  <span>{t("Edit")}</span>
                </div>
              </Label>
              <Input
                id="picture"
                type="file"
                className="hidden"
                onChange={(event) => {
                  if (event.target.files && event.target.files[0]) {
                    uploadFile(event.target.files[0]).then((res) => {
                      form.setValue("file_id", res[0].id);
                      setFile(res[0]);
                    });
                  }
                }}
              />
            </div>
          </div>

          <div className="grow">
            <h3 className="mb-5 font-semibold text-[21px] leading-normal">
              {t("About me")}
            </h3>
            <div className="mb-5 grid grid-cols-3 gap-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-500 font-normal">
                      {t("Name")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder=""
                        className="h-[45px] border-[#DCDCDC]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phonenumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-500 font-normal">
                      {t("Phone number")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="+998(99)"
                        className="h-[45px] border-[#DCDCDC]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-[21px] leading-normal">
                {t("My addresses")}
              </h3>
              <AddressForm onSuccess={() => {}} />
            </div>

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem className="mt-4 mb-5">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="space-y-4"
                    >
                      {system?.addresses &&
                        system.addresses.length > 0 &&
                        system.addresses.map((adr) => {
                          return (
                            <div
                              key={adr.id}
                              className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]"
                            >
                              <RadioGroupItem
                                value={adr.id.toString()}
                                id={`existing-${adr.id}`}
                                className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                              />
                              <Label
                                htmlFor={`existing-${adr.id}`}
                                className="text-base font-normal flex-1 text-[#000]"
                              >
                                {adr.address}
                              </Label>
                              <Button
                                type="button"
                                variant="ghost"
                                className="cursor-pointer"
                                onClick={() => handleViewClick(adr)}
                              >
                                <Eye />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                className="cursor-pointer"
                                onClick={() => handleDeleteClick(adr.id)}
                              >
                                <Trash2 />
                              </Button>
                            </div>
                          );
                        })}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="mb-10 flex justify-end">
              <Button type="submit" className="w-full cursor-pointer">
                {t("Save")}
              </Button>
            </div>
          </div>
        </form>
      </Form>

      {/* View Address Modal */}
      <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
        <DialogContent className="max-w-2xl z-100">
          <DialogHeader>
            <DialogTitle>View Address</DialogTitle>
          </DialogHeader>
          {addressToView && (
            <div className="space-y-6">
              <div>
                <Label>Location</Label>
                <YMaps
                  query={{ apikey: "96fc546a-9f42-4bea-bcf5-834dbb489e9d" }}
                >
                  <div className="h-[300px] rounded-xl overflow-hidden border mt-2">
                    <Map
                      state={{
                        center: [
                          parseFloat(addressToView.lat),
                          parseFloat(addressToView.lng),
                        ],
                        zoom: 15,
                      }}
                      width="100%"
                      height="100%"
                    >
                      <Placemark
                        geometry={[
                          parseFloat(addressToView.lat),
                          parseFloat(addressToView.lng),
                        ]}
                      />
                    </Map>
                  </div>
                </YMaps>
              </div>

              <div>
                <Label>Address</Label>
                <Input
                  value={addressToView.address}
                  readOnly
                  className="mt-2 bg-gray-50"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewModalOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Address Modal */}
      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle></DialogTitle>
            <DialogDescription>
              {t(
                "Are you sure you want to delete this address? This action cannot be undone"
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={handleDeleteCancel}
              disabled={deleteLoading}
            >
              {t("Cancel")}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleteLoading}
            >
              {deleteLoading ? t("Deleting") : t("Delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Page;
