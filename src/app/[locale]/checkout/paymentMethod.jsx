import React from 'react';
import Image from "next/image";
import { cn } from "@/lib/utils"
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

const PaymentMethod = ({form}) => {
    const t = useTranslations("");

    return (
        <AccordionItem value="payment" className="mb-5 pb-0">
        <AccordionTrigger
            className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                        <span className="text-lg font-medium">
                          {t("Payment methods")}
                        </span>
        </AccordionTrigger>
        <AccordionContent className="px-0 pb-0">
            <FormField
                control={form.control}
                name="paymentMethod"
                render={({field}) => {
                    const isPaymeDisabled = true;
                    return(
                        <FormItem className="mt-4">
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="max-w-[500px] w-full p-6 flex border border-[#E4E7E9] rounded-[8px]"
                                >
                                    <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                        <Label
                                            htmlFor="cash"
                                            className="mb-4 flex flex-col items-center text-sm font-medium text-[#191C1F] cursor-pointer"
                                        >
                                            <Image
                                                src="/icons/cash.svg"
                                                width={50}
                                                height={40}
                                                alt="Payme"
                                            />
                                            <span>Наличные</span>
                                        </Label>
                                        <RadioGroupItem
                                            value={1}
                                            id="cash"
                                            className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                        />
                                    </div>
                                    <div className="w-[2px] bg-[#E4E7E9]"></div>
                                    <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                        <Label
                                            htmlFor="payme"
                                            className={`mb-4 flex flex-col items-center text-sm font-medium cursor-pointer text-[#191C1F] ${
                                                isPaymeDisabled ? "opacity-50 cursor-not-allowed" : ""
                                            }`}
                                        >
                                            <Image
                                                src="/images/Payme.png"
                                                width={83}
                                                height={50}
                                                alt="Payme"
                                            />
                                            <span>Payme</span>
                                        </Label>

                                        <RadioGroupItem
                                            value={3}
                                            id="payme"
                                            disabled={isPaymeDisabled} // 👈 disabled flag
                                            className={cn(
                                                "border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer",
                                                isPaymeDisabled && "opacity-50 cursor-not-allowed pointer-events-none"
                                            )}
                                        />
                                    </div>
                                    <div className="w-[2px] bg-[#E4E7E9]"></div>
                                    <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                        <Label
                                            htmlFor="click"
                                            className={`mb-4 flex flex-col items-center text-sm font-medium cursor-pointer text-[#191C1F] ${
                                                isPaymeDisabled ? "opacity-50 cursor-not-allowed" : ""
                                            }`}
                                        >
                                            <Image
                                                src="/images/Click.png"
                                                width={83}
                                                height={50}
                                                alt="Payme"
                                            />
                                            <span>Click</span>
                                        </Label>

                                        <RadioGroupItem
                                            value={4}
                                            id="click"
                                            disabled={isPaymeDisabled} // 👈 disabled flag
                                            className={cn(
                                                "border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer",
                                                isPaymeDisabled && "opacity-50 cursor-not-allowed pointer-events-none"
                                            )}
                                        />
                                    </div>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )
                }}
            />
        </AccordionContent>
    </AccordionItem>
    );
};

export default PaymentMethod;
