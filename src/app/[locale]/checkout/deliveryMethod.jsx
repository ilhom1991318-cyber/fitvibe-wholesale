import React from 'react';
import {Label} from "@/components/ui/label";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";
import {useTranslations} from "next-intl";

const DeliveryMethod = ({form}) => {
    const t = useTranslations("");

    return (
        <AccordionItem value="delivery" className="mb-5 pb-0">
            <AccordionTrigger
                className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                <span className="text-lg font-medium">{t("Delivery")}</span>
            </AccordionTrigger>
            <AccordionContent className="px-0 pb-0">
                <FormField
                    control={form.control}
                    name="delivery_type"
                    render={({field}) => (
                        <FormItem className="mt-4">
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="max-w-[374px] w-full p-6 flex border border-[#E4E7E9] rounded-[8px]"
                                >
                                    <div
                                        className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                        <Label
                                            htmlFor="delivery"
                                            className="mb-4 text-sm font-medium text-[#191C1F] cursor-pointer"
                                        >
                                            {t("Delivery")}
                                        </Label>
                                        <RadioGroupItem
                                            value={1}
                                            id="delivery"
                                            className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                        />
                                    </div>

                                    <div
                                        className="w-[2px] h-[66px] bg-[#E4E7E9]"></div>
                                    <div
                                        className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                        <Label
                                            htmlFor="pickup"
                                            className="mb-4 text-sm font-medium text-[#191C1F] cursor-pointer"
                                        >
                                            {t("Self pickup")}
                                        </Label>
                                        <RadioGroupItem
                                            value={2}
                                            id="pickup"
                                            className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                        />
                                    </div>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
            </AccordionContent>
        </AccordionItem>
    );
};

export default DeliveryMethod;
