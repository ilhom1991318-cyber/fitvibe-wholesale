import React from 'react';
import {useTranslations} from "next-intl";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {Input} from "@/components/ui/input";

const BuyerInfo = ({form}) => {
    const t = useTranslations("");

    return (
        <AccordionItem value="buyerinfo" className="mb-5 pb-0">
            <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                <span className="text-lg font-medium">
                  {t("Buyer`s info")}
                </span>
            </AccordionTrigger>
            <AccordionContent className="px-0 pb-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({field}) => (
                            <FormItem className="ga-[5px]">
                                <FormLabel className="text-sm text-[#11111180] font-normal">
                                    {t("Name")}
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} className="h-[45px]"/>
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
                                <FormLabel className="text-sm text-gray-500 font-normal">
                                    {t("Phone number")}
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} className="h-[45px]"/>
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />
                </div>
            </AccordionContent>
        </AccordionItem>
    );
};

export default BuyerInfo;
