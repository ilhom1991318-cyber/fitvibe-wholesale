"use client";
import React, { useState, useEffect } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";

const Language = () => {
    const router = useRouter();
    const params = useParams();
    const t = useTranslations();

    const currentLocale = params.locale as string;
    const [selectedLanguage, setSelectedLanguage] = useState(currentLocale);

    const languages = [
        { value: "en", label: "English" },
        { value: "uz", label: "O'zbekcha" },
        { value: "ru", label: "Русский" },
    ];

    // Update selected language when locale changes
    useEffect(() => {
        setSelectedLanguage(currentLocale);
    }, [currentLocale]);

    const handleLanguageChange = (newLocale: string) => {
        setSelectedLanguage(newLocale);

        // Save to localStorage
        localStorage.setItem('language', newLocale);

        // Update the route
        router.replace("/profile-mobile/language", { locale: newLocale })
    };

    return (
        <div><div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
            <ArrowLeft size={24} color="white" onClick={() => router.back()} />
            <h2 className="text-base font-bold text-white">{t('Language')}</h2>
        </div>
            <div className="p-6">
                <h1 className="text-2xl font-semibold mb-6">{t("Language")}</h1>

                <RadioGroup
                    value={selectedLanguage}
                    onValueChange={handleLanguageChange}
                    className="space-y-4"
                >
                    {languages.map((language) => (
                        <Card
                            key={language.value}
                            className="p-0 shadow-none border border-gray-200"
                        >
                            <div className="flex items-center p-4">
                                <RadioGroupItem
                                    value={language.value}
                                    id={language.value}
                                    className="mr-4 size-5 border-2 border-gray-400 data-[state=checked]:border-[#ff385c] data-[state=checked]:bg-white"
                                />
                                <Label
                                    htmlFor={language.value}
                                    className="flex-1 text-base font-medium cursor-pointer"
                                >
                                    {language.label}
                                </Label>
                            </div>
                        </Card>
                    ))}
                </RadioGroup>
            </div></div>
    );
};

export default Language;