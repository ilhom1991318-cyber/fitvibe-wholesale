"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, User, Lock, ChevronDown, ChevronUp, Gift } from "lucide-react";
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
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useReferralCode } from "@/hooks/useReferralCode";

type RegisterFormValues = {
  name: string;
  phone: string;
  password: string;
  repeatPassword: string;
  invite_code?: string;
};

export default function RegisterForm({
  onSuccess,
}: {
  onSuccess: (phone: string, name: string, password: string) => void;
}) {
  const t = useTranslations("");
  const { referralCode } = useReferralCode();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInviteCode, setShowInviteCode] = useState(false);
  
  const form = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      phone: "",
      password: "",
      repeatPassword: "",
      invite_code: "",
    },
  });

  // Referral code mavjud bo'lsa, form ni to'ldirish va invite code section ni ochish
  useEffect(() => {
    if (referralCode) {
      form.setValue('invite_code', referralCode);
      setShowInviteCode(true);
    }
  }, [referralCode, form]);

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
        invite_code: values.invite_code || undefined,
      });
      onSuccess(values.phone, values.name, values.password);
    } catch (e: any) {
      const errorMessage = get(e, "response.data.errorMessage");
      const message = get(e, "response.data.message");
      toast.error(errorMessage ? errorMessage : message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="fake-inputs">
          <input type="tel" name="phone" />
          <input type="password" name="password" />
        </div>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                {t("Name")}
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    id="name"
                    placeholder={t("Your name")}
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
                    id="password"
                    type="password"
                    placeholder={t("Create your password")}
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
          name="repeatPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600 font-normal">
                {t("Repeat password")}
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    {...field}
                    id="repeat-password"
                    type="password"
                    placeholder={t("Repeat your password")}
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
                    id="phone"
                    type="tel"
                    placeholder="+99899 123 4455"
                    className="border-gray-200 focus:border-gray-300 focus:ring-0 h-12 pl-10"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Invite Code Section */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowInviteCode(!showInviteCode)}
            className={cn(
              "w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer",
              showInviteCode 
                ? "border-green-500 bg-green-50" 
                : "border-gray-200 hover:border-gray-300 bg-white"
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "p-2 rounded-full transition-colors duration-200",
                showInviteCode ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
              )}>
                <Gift className="h-4 w-4" />
              </div>
              <span className="font-medium text-gray-700">
                У меня есть код приглашения (реферал)
              </span>
            </div>
            {showInviteCode ? (
              <ChevronUp className="h-5 w-5 text-green-500" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-400" />
            )}
          </button>

          {showInviteCode && (
            <div className="animate-in slide-in-from-top-2 duration-200">
              <FormField
                control={form.control}
                name="invite_code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-600 font-normal">
                      Код приглашения
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        id="invite_code"
                        placeholder="Введите код приглашения"
                        className="border-gray-200 focus:border-green-500 focus:ring-0 h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
        </div>

        {error && <div className="text-red-500 text-sm">{error}</div>}

        <div className="flex gap-4 pt-4">
          <Button
            variant="outline"
            className={cn(
              "flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50",
              "max-md:text-[14px]"
            )}
            type="button"
            onClick={() => form.reset()}
            disabled={loading}
          >
            {t("Назад")}
          </Button>
          <Button
            className={cn(
              "flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white",
              "max-md:text-[14px]"
            )}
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
