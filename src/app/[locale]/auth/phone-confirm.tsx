"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import api from "@/lib/api/axios";
import {useTranslations} from "next-intl";
import {get} from "lodash";
import {toast} from "react-toastify";

export default function PhoneConfirmForm({
    phone,
    onSuccess,
    onBack,
    name,
    password
}: {
    phone: string;
    onSuccess: (data: any) => void;
    onBack: () => void;
    name?: string;
    password?: string;
}) {
    const [loading, setLoading] = useState(false);
    const [code, setCode] = useState("");
    const t = useTranslations();

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post("/profile/auth/phone-confirm", {
                phone,
                code,
                name,
                password
            });
            localStorage.setItem("token", res.data.token);
            onSuccess(res.data);
        } catch (e: any) {
            const errorMessage = get(e, 'response.data.errorMessage')
            const message = get(e, 'response.data.message')
            toast.error(errorMessage ? errorMessage : message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <div className="text-center mb-8">
                <p className="text-[#414141] leading-relaxed">
                    {t('EnterSMSCodeToNumber', {phone: phone})}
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
                <div className="flex gap-4 pt-4">
                    <Button
                        variant="outline"
                        className="flex-1 h-12 rounded-full border-gray-300 font-medium text-base text-[#141721] hover:bg-gray-50"
                        type="button"
                        onClick={onBack}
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
    );
}
