"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";
import PhoneConfirmForm from "./phone-confirm";
import ForgotForm from "./forgot-form";
import PhoneConfirmPassword from "./phone-confirm-password";
import { useUser } from "@/context/user-context";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export default function AuthorizationPage() {
  const searchParams = useSearchParams();
  const defaultTab = (searchParams.get("type") as "auth" | "verification" | "verification-password" | "forgot") || "auth"

  const t = useTranslations("");
  const router = useRouter();
  const { setUser } = useUser();
  const [activeTab, setActiveTab] = useState("login");
  const [currentStep, setCurrentStep] = useState<
    "auth" | "verification" | "verification-password" | "forgot"
  >(defaultTab);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div
      className={cn(
        "flex items-center justify-center py-20",
        "max-md:pt-[145px] max-md:pb-0 max-md:!bg-[url('/images/auth-bg-mobile.png')]"
      )}
      style={{
        backgroundImage: "url('/images/auth-bg.png')",
        backgroundSize: "contain",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {currentStep === "verification" && (
        <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5 max-md:gap-5 max-md:shadow-none max-md:border-none">
          <CardHeader className="text-center p-0">
            <h1 className="text-[32px] font-bold text-[#000000] max-md:text-[21px] max-md:font-semibold">
              {t("Confirm")}
            </h1>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <PhoneConfirmForm
              {...{ name, password }}
              phone={phoneNumber}
              onSuccess={(data) => {
                setUser(data);
                router.push("/");
              }}
              onBack={() => setCurrentStep("auth")}
            />
          </CardContent>
        </Card>
      )}
      {currentStep === "auth" && (
        <Card
          className={cn(
            "max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5",
            "max-md:border-none max-md:shadow-none max-md:p-[23px_16px] max-md:gap-5 max-md:mb-[-76px]"
          )}
        >
          <CardHeader className="text-center p-0">
            <h1 className="text-[26px] font-bold text-[#000000] max-md:text-[21px] max-md:font-semibold">
              {t("Войти в систему или создать учетную запись")}
            </h1>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 mb-7.5 bg-[#F7F8F7] p-2.5 h-auto rounded-[12px] max-md:p-[5px]">
                <TabsTrigger
                  value="login"
                  className={cn(
                    "data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer",
                    "max-md:text-sm max-md:p-3"
                  )}
                >
                  {t("Login")}
                </TabsTrigger>
                <TabsTrigger
                  value="register"
                  className={cn(
                    "data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer",
                    "max-md:text-sm max-md:p-3"
                  )}
                >
                  {t("Register")}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-6">
                <LoginForm
                  setCurrentStep={setCurrentStep}
                  onSuccess={(data) => {
                    if (data.status === 10) {
                      setUser(data);
                      router.push("/");
                    } else {
                      setPhoneNumber(data.phone);
                      setCurrentStep("verification");
                    }
                  }}
                />
              </TabsContent>

              <TabsContent value="register" className="space-y-6">
                <RegisterForm
                  onSuccess={(phone, name, password) => {
                    setPhoneNumber(phone);
                    setName(name);
                    setPassword(password);
                    setCurrentStep("verification");
                  }}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
      {currentStep === "forgot" && (
        <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5 max-md:shadow-none max-md:border-none max-md:p-[30px_20px]">
          <CardHeader className="text-center p-0">
            <h1 className="text-[32px] font-bold text-[#000000] max-md:text-[26px]">
              {t("Восстановить пароль")}
            </h1>
          </CardHeader>
          <CardContent className="px-8 pb-8 max-md:p-0">
            <ForgotForm
              setCurrentStep={setCurrentStep}
              onSuccess={(data) => {
                setPhoneNumber(data.phone);
                setCurrentStep("verification-password");
              }}
            />
          </CardContent>
        </Card>
      )}
      {currentStep === "verification-password" && (
        <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
          <CardHeader className="text-center p-0">
            <h1 className="text-[32px] font-bold text-[#000000]">
              {t("Восстановить пароль")}
            </h1>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <PhoneConfirmPassword
              {...{ password, name, setName, setPassword }}
              phone={phoneNumber}
              setCurrentStep={setCurrentStep}
              onSuccess={(data) => {
                setUser(data);
                router.push("/");
              }}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
