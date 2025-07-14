"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";
import PhoneConfirmForm from "./phone-confirm";
import ForgotForm from "./forgot-form";
import PhoneConfirmPassword from "./phone-confirm-password";
import {useUser} from "@/context/user-context";
import {useTranslations} from "next-intl";

export default function AuthorizationPage() {
    const t = useTranslations("");
    const router = useRouter();
    const {setUser} = useUser();
    const [activeTab, setActiveTab] = useState("login");
    const [currentStep, setCurrentStep] = useState<"auth" | "verification" | "verification-password" | "forgot">(
        "auth"
    );
    const [phoneNumber, setPhoneNumber] = useState("");
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div
            className="flex items-center justify-center py-20"
            style={{
                backgroundImage: "url('/images/auth-bg.png')",
                backgroundSize: "contain",
                backgroundPosition: "top",
                backgroundRepeat: "no-repeat",
            }}
        >

            {currentStep === 'verification' && (
                <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
                    <CardHeader className="text-center p-0">
                        <h1 className="text-[32px] font-bold text-[#000000]">
                            {t("Confirm")}
                        </h1>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <PhoneConfirmForm
                            {...{name,password}}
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
            {currentStep === 'auth' && (
                <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
                    <CardHeader className="text-center p-0">
                        <h1 className="text-[26px] font-bold text-[#000000]">
                            {t("Войти в систему или создать учетную запись")}
                        </h1>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Tabs
                            value={activeTab}
                            onValueChange={setActiveTab}
                            className="w-full"
                        >
                            <TabsList
                                className="grid w-full grid-cols-2 mb-7.5 bg-[#F7F8F7] p-2.5 h-auto rounded-[12px]">
                                <TabsTrigger
                                    value="login"
                                    className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                                >
                                    {t("Login")}
                                </TabsTrigger>
                                <TabsTrigger
                                    value="register"
                                    className="data-[state=active]:bg-white font-semibold text-[21px] text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                                >
                                    {t("Register")}
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="login" className="space-y-6">
                                <LoginForm
                                    setCurrentStep={setCurrentStep}
                                    onSuccess={(data) => {
                                        if(data.status === 10){
                                            setUser(data);
                                            router.push("/");
                                        }else{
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
            {currentStep === 'forgot' && (
                <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
                    <CardHeader className="text-center p-0">
                        <h1 className="text-[32px] font-bold text-[#000000]">
                            {t("Восстановить пароль")}
                        </h1>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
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
            {currentStep === 'verification-password' && (
                <Card className="max-w-full w-[490px] p-7.5 bg-white shadow-xl rounded-[20px] gap-7.5">
                    <CardHeader className="text-center p-0">
                        <h1 className="text-[32px] font-bold text-[#000000]">
                            {t("Восстановить пароль")}
                        </h1>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <PhoneConfirmPassword
                            {...{password, name, setName, setPassword}}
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
