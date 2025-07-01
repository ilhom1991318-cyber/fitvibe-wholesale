"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Lock } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import api from "@/lib/api/axios";
import { get } from "lodash";
import { User } from "@/types/user";
import { toast } from 'react-toastify';
import {useTranslations} from "next-intl";
import { useRouter } from 'next/navigation'

type LoginFormValues = {
  phone: string;
  password: string;
};

export default function LoginForm({onSuccess, setCurrentStep}: { onSuccess: (user: User) => void; setCurrentStep: (step: "auth" | "forgot" | "verification" | "verification-password") => void; }) {
  const router = useRouter()
  const t = useTranslations("");
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setLoading(true);
    try {
      const res = await api.post<User>("/profile/auth/sign-in", {
        phone: values.phone,
        password: values.password,
      });
      localStorage.setItem("token", res.data.token);
      onSuccess(res.data);
    } catch (e: unknown) {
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                {t("Phone number")}
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    type="text"
                    placeholder="+99899 123 4455"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                {t("Password")}
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    type="password"
                    placeholder={t("Enter your password")}
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="text-right mb-0">
          <button
              type={"button"}
              onClick={() => setCurrentStep('forgot')}
              className="text-sm text-blue-600 hover:text-blue-800 underline underline-offset-2 cursor-pointer"
          >
            Забыли пароль?
          </button>
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            variant="outline"
            className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
            type="button"
            onClick={() => {
              form.reset()
              router.back()
            }}
            disabled={loading}
          >
            {t("Назад")}
          </Button>
          <Button
            className="flex-1 h-12 items-center rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? t("Logging in") : t("Login")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
