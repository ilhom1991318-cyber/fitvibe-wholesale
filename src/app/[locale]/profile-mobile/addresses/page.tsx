"use client";
import React from "react";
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
import { useSystem } from "@/context/system-context";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { ProfileFormData } from "../edit/page";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "@/i18n/navigation";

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

    const { system } = useSystem();
    return (
        <Form {...form}>
            <div>
                <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                    <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                    <h2 className="text-base font-bold text-white">Product overview</h2>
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
                                                        {/* <Button type="button" variant="ghost" onClick={() => handleViewClick(adr)}>
                                                    <Eye />
                                                </Button> */}
                                                        {/* <Button
                                                    type="button"
                                                    variant="ghost"
                                                    onClick={() => handleDeleteClick(adr.id)}
                                                >
                                                    <Trash2 />
                                                </Button> */}
                                                    </div>
                                                </div>
                                            ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="mb-10 flex justify-end">
                        <Button type="submit" className="w-full md:w-[200px] cursor-pointer">
                            {t("Save")}
                        </Button>
                    </div>
                </div>
            </div></Form>
    )
}

export default Addresses