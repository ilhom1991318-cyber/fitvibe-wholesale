"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Phone, User, Lock} from "lucide-react";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import api from "@/lib/api/axios";
import {get} from "lodash";
import {toast} from "react-toastify";
import {useTranslations} from "next-intl";

type RegisterFormValues = {
    name: string;
    phone: string;
    password: string;
    repeatPassword: string;
};

export default function RegisterForm({
                                         onSuccess,
                                     }: {
    onSuccess: (phone: string, name: string, password: string) => void;
}) {
    const t = useTranslations("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const form = useForm<RegisterFormValues>({
        defaultValues: {
            name: "",
            phone: "",
            password: "",
            repeatPassword: "",
        },
    });

    async function onSubmit(values: RegisterFormValues) {
        setError(null);
        if (values.password !== values.repeatPassword) {
            setError("Passwords do not match");
            return;
        }
        setLoading(true);
        try {
            await api.post("/profile/auth/sign-up", {
                name: values.name,
                phone: values.phone,
                password: values.password,
            });
            onSuccess(values.phone, values.name, values.password);
        } catch (e: any) {
            const errorMessage = get(e, 'response.data.errorMessage')
            const message = get(e, 'response.data.message')
            toast.error(errorMessage ? errorMessage : message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className='fake-inputs'>
                    <input type="tel" name="phone"/>
                    <input type="password" name="password"/>
                </div>
                <FormField
                    control={form.control}
                    name="name"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel className="text-gray-600 font-normal">{t("Name")}</FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <User
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"/>
                                    <Input
                                        {...field}
                                        id="name"
                                        placeholder={t("Your name")}
                                        className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel className="text-gray-600 font-normal">
                                {t("Password")}
                            </FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <Lock
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"/>
                                    <Input
                                        {...field}
                                        id="password"
                                        type="password"
                                        placeholder={t("Create your password")}
                                        className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="repeatPassword"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel className="text-gray-600 font-normal">
                                {t("Repeat password")}
                            </FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <Lock
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"/>
                                    <Input
                                        {...field}
                                        id="repeat-password"
                                        type="password"
                                        placeholder={t("Repeat your password")}
                                        className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="phone"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel className="text-gray-600 font-normal">
                                {t("Phone number")}
                            </FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <Phone
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"/>
                                    <Input
                                        {...field}
                                        id="phone"
                                        type="tel"
                                        placeholder="+99899 123 4455"
                                        className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                {error && <div className="text-red-500 text-sm">{error}</div>}

                <div className="flex gap-4 pt-4">
                    <Button
                        variant="outline"
                        className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                        type="button"
                        onClick={() => form.reset()}
                        disabled={loading}
                    >
                        {t("Назад")}
                    </Button>
                    <Button
                        className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? t("Registering") : t("Register")}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
