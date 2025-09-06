"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Eye, Trash2 } from "lucide-react";

import AddressForm from "../../profile/address-form";
import { Address, useSystem } from "@/context/system-context";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { ProfileFormData } from "../edit/page";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "@/i18n/navigation";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import FooterMobile from "@/components/footer/footer-mobile";

const uzbekPhoneSchema = z
    .string()
    .regex(/^\+998\d{9}$/, "Phone number must start with +998 and be 13 digits long");

const profileSchema = z.object({
    name: z.string().min(1, "Name is required"),
    file_id: z.number().optional(),
    phonenumber: uzbekPhoneSchema,
    address: z.string().optional(),
});


const Addresses = () => {
    const router = useRouter()
    const form = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: "",
            phonenumber: "",
        },
    });
    const t = useTranslations()

    const { system, setSystem } = useSystem();
    const [addressToView, setAddressToView] = useState<Address>(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [addressToDelete, setAddressToDelete] = useState<number | null>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handleViewClick = (address) => {
        setAddressToView(address);
        setViewModalOpen(true);
    };

    const handleDeleteClick = (addressId: number) => {
        setAddressToDelete(addressId);
        setDeleteModalOpen(true);
    };

    const handleDeleteCancel = () => {
        setDeleteModalOpen(false);
        setAddressToDelete(null);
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

    return (
        <div>
            <FooterMobile />
        <Form {...form}>
            <div>
                <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                    <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                    <h2 className="text-base font-bold text-white">Мои адреса</h2>
                </div>
                <div className="container !pt-4">
                    <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        <h3 className="font-semibold text-[21px] leading-normal">{t("My addresses")}</h3>
                        <AddressForm onSuccess={() => { }} />
                    </div>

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
                                            system.addresses.map((adr) => (
                                                <div
                                                    key={adr.id}
                                                    className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]"
                                                >
                                                    <RadioGroupItem
                                                        value={adr.id.toString()}
                                                        id={`existing-${adr.id}`}
                                                        className="size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                    />
                                                    <Label
                                                        htmlFor={`existing-${adr.id}`}
                                                        className="text-base font-normal flex-1 text-[#000]"
                                                    >
                                                        {adr.address}
                                                    </Label>
                                                    <div className="flex gap-2">
                                                        <Button type="button" variant="ghost" onClick={() => handleViewClick(adr)}>
                                                            <Eye />
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            onClick={() => handleDeleteClick(adr.id)}
                                                        >
                                                            <Trash2 />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />


                </div>
            </div>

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

        </Form>
        </div>
    )
}

export default Addresses