"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import api from "@/lib/api/axios";
import {useTranslations} from "next-intl";
import {get} from "lodash";
import {toast} from "react-toastify";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {useForm} from "react-hook-form";
import {Lock} from "lucide-react";

export default function PhoneConfirmForm({phone, onSuccess, setCurrentStep}) {
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState("");
  const t = useTranslations();

  const form = useForm({
    defaultValues: {
      password: "",
      repeatPassword: "",
    },
  });

  async function onSubmit(values) {
    if (values.password !== values.repeatPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/profile/auth/recovery-password", {
        phone: phone,
        code: code,
        password: values.password,
      });
      localStorage.setItem("token", res.data.token);
      onSuccess(res.data);
    } catch (e) {
      const errorMessage = get(e, 'response.data.errorMessage')
      const message = get(e, 'response.data.message')
      toast.error(errorMessage ? errorMessage : message);
    } finally {
      setLoading(false);
    }
  }

  return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="text-center mb-8">
            <p className="text-[#414141] leading-relaxed">
              {t('EnterSMSCodeToNumber', { phone: '+998935985544' })}
            </p>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label
                  htmlFor="verification-code"
                  className="text-gray-600 font-normal"
              >
                {t("Code")}
              </Label>
              <div className="flex justify-center">
                <InputOTP maxLength={4} value={code} onChange={setCode}>
                  <InputOTPGroup>
                    <InputOTPSlot
                        index={0}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                    />
                    <InputOTPSlot
                        index={1}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                    />
                    <InputOTPSlot
                        index={2}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                    />
                    <InputOTPSlot
                        index={3}
                        className="w-12 h-12 text-lg border-gray-200 focus:border-gray-300"
                    />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>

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

            <div className="flex gap-4 pt-4">
              <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                  type="button"
                  onClick={() => setCurrentStep('forgot')}
                  disabled={loading}
              >
                {t("Назад")}
              </Button>
              <Button
                  className="flex-1 h-12 rounded-[27px] bg-[#FF385C] hover:bg-red-600 font-medium text-base text-white"
                  type="submit"
                  disabled={loading || code.length !== 4}
              >
                {loading ? t("Confirming") : t("Confirm")}
              </Button>
            </div>
          </div>
        </form>
      </Form>
  );
}
