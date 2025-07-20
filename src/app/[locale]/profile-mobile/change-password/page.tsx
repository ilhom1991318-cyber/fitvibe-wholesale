"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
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
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

const passwordSchema = z
    .object({
        newPassword: z.string().min(6, "Password must be at least 6 characters"),
        repeatPassword: z.string().min(6, "Password must be at least 6 characters"),
    })
    .refine((data) => data.newPassword === data.repeatPassword, {
        message: "Passwords don't match",
        path: ["repeatPassword"],
    });

type PasswordFormData = z.infer<typeof passwordSchema>;

const Page = () => {
    const router = useRouter()
    const t = useTranslations();

    const form = useForm<PasswordFormData>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            newPassword: "",
            repeatPassword: "",
        },
    });

    const onSubmit = (data: PasswordFormData) => {
        console.log(data);
    };
    return (
        <div>
            <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <h2 className="text-base font-bold text-white">{t("Change Password")}</h2>
            </div>
            <div className="container !pt-4">
                <h1 className="mb-5 text-[21px] font-semibold">{t("Change Password")}</h1>
                <div className="max-w-md">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="newPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm text-gray-500 font-normal">
                                            {t("New password")}
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="password"
                                                placeholder={t("password")}
                                                className="h-[45px] border-[#DCDCDC]"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="repeatPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm text-gray-500 font-normal">
                                            {t("Repeat password")}
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="password"
                                                placeholder={t("password")}
                                                className="h-[45px] border-[#DCDCDC]"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button
                                type="submit"
                                className="w-full h-12 bg-black text-white hover:bg-gray-800 rounded-md"
                            >
                                {t("Update Password")}
                            </Button>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default Page;
