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
import { Eye, Trash2, User, Phone, MapPin, Camera, Settings, Copy, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import api from "@/lib/api/axios";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import FooterMobile from "@/components/footer/footer-mobile";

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
  const [isLoading, setIsLoading] = useState(false);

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

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      await updateUser(data);
      toast.success(t("Profile updated successfully"));
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("Profile Settings")}</h1>
          <p className="text-gray-600">{t("Manage your account information and preferences")}</p>
        </div>

                <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Referral Code Section */}
            {user?.referral_code && (
              <Card className="py-0 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b pt-6 space-y-0">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Copy className="h-5 w-5" />
                    {t("Referral ID")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-mono font-bold text-blue-600">{user.referral_code}</p>
                      <p className="text-sm text-gray-500 mt-1">{t("Share this code with friends to earn rewards")}</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2 border-blue-300 text-blue-600 hover:bg-blue-50"
                      onClick={() => {
                        navigator.clipboard.writeText(user.referral_code);
                        toast.success(t("Referral ID copied to clipboard!"));
                      }}
                    >
                      <Copy className="h-4 w-4" />
                      {t("Copy")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

                         {/* Personal Information */}
             <Card className="py-0 overflow-hidden">
               <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b pt-6 space-y-0">
                 <CardTitle className="flex items-center gap-2 text-gray-800">
                   <User className="h-5 w-5" />
                   {t("Personal Information")}
                 </CardTitle>
               </CardHeader>
               <CardContent className="p-8 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {t("Full Name")}
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder={t("Enter your full name")}
                            className="h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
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
                        <FormLabel className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {t("Phone Number")}
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="+998 99 123 4567"
                            className="h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

 
              </CardContent>
            </Card>

                         {/* Addresses Section */}
             <Card className="py-0 overflow-hidden">
               <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b pt-6 space-y-0">
                 <div className="flex items-center justify-between">
                   <CardTitle className="flex items-center gap-2 text-gray-800">
                     <MapPin className="h-5 w-5" />
                     {t("Delivery Addresses")}
                   </CardTitle>
                   <AddressForm onSuccess={() => {}} />
                 </div>
               </CardHeader>
               <CardContent className="p-8 pt-0">
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="space-y-4"
                        >
                          {system?.addresses && system.addresses.length > 0 ? (
                            system.addresses.map((adr) => (
                              <div
                                key={adr.id}
                                className="group relative p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200"
                              >
                                <div className="flex items-center space-x-4">
                                  <RadioGroupItem
                                    value={adr.id.toString()}
                                    id={`existing-${adr.id}`}
                                    className="size-5 border-2 border-gray-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
                                  />
                                  <Label
                                    htmlFor={`existing-${adr.id}`}
                                    className="flex-1 text-base font-medium text-gray-800 cursor-pointer"
                                  >
                                    {adr.address}
                                  </Label>
                                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 hover:bg-blue-50"
                                      onClick={() => handleViewClick(adr)}
                                    >
                                      <Eye className="h-4 w-4 text-gray-600" />
                                    </Button>
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 hover:bg-red-50"
                                      onClick={() => handleDeleteClick(adr.id)}
                                    >
                                      <Trash2 className="h-4 w-4 text-red-600" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                                                         <div className="text-center py-8 text-gray-500">
                               <MapPin className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                               <p>{t("No addresses added yet")}</p>
                               <p className="text-sm">{t("Add your first delivery address above")}</p>
                             </div>
                          )}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
                             <Button 
                 type="submit" 
                 className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
                 disabled={isLoading}
               >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                                       <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                   {t("Saving")}
                 </div>
               ) : (
                 <div className="flex items-center gap-2">
                   <Settings className="h-4 w-4" />
                   {t("Save Changes")}
                 </div>
               )}
              </Button>
            </div>
          </form>
        </Form>

        {/* View Address Modal */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
                             <DialogTitle className="flex items-center gap-2">
                 <MapPin className="h-5 w-5" />
                 {t("Address Details")}
               </DialogTitle>
            </DialogHeader>
            {addressToView && (
              <div className="space-y-6">
                                 <div>
                   <Label className="text-sm font-medium text-gray-700">{t("Location")}</Label>
                  <YMaps
                    query={{ apikey: "96fc546a-9f42-4bea-bcf5-834dbb489e9d" }}
                  >
                    <div className="h-[300px] rounded-xl overflow-hidden border border-gray-200 mt-2">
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
                   <Label className="text-sm font-medium text-gray-700">{t("Full Address")}</Label>
                  <Input
                    value={addressToView.address}
                    readOnly
                    className="mt-2 bg-gray-50 border-gray-200"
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
                             <DialogTitle className="flex items-center gap-2 text-red-600">
                 <Trash2 className="h-5 w-5" />
                 {t("Delete Address")}
               </DialogTitle>
              <DialogDescription className="text-gray-600">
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
                className="bg-red-600 hover:bg-red-700"
              >
                {deleteLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {t("Deleting")}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    {t("Delete")}
                  </div>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* Mobile Footer */}
      <FooterMobile />
    </div>
  );
};

export default Page;
