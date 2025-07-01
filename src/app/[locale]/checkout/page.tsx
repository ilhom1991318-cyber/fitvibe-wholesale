"use client";

import {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";
import {Label} from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import {useTranslations} from "next-intl";
import {useUser} from "@/context/user-context";
import { cn } from "@/lib/utils"
import Aside from "./aside";

const formSchema = z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(1, "Phone number is required"),
    addressType: z.enum(["existing1", "existing2", "new"]),
    province: z.string().optional(),
    region: z.string().optional(),
    zip: z.string().optional(),
    address: z.string().optional(),
    deliveryMethod: z.enum(["delivery", "pickup"]),
    paymentMethod: z.enum(["payme", "click", "card"]),
    cardNumber: z.string().optional(),
    expiryMonth: z.string().optional(),
    expiryYear: z.string().optional(),
    smsCode: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function CheckoutPage() {
    const [openAccordion, setOpenAccordion] = useState<string[]>(["buyerinfo", "delivery", "payment"]);
    const t = useTranslations("");
    const {user} = useUser();

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            phone: '',
            addressType: "new",
            deliveryMethod: 1,
            paymentMethod: 1,
        },
    });

    const onSubmit = (data: FormData) => {
        console.log(data);
    };

    useEffect(() => {
        if(user){
            form.reset({
                name: user.name || "",
                surname: "Jalilov",
                phone: user.phone || "",
                addressType: "new",
                deliveryMethod: "delivery",
                paymentMethod: "card",
            });
        }
    }, [user])

    return (
        <section className="pt-7.5">
            <div className="min-h-screen bg-white">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex gap-12">
                        {/* Left Column - Form */}
                        <div className="grow">
                            <h1 className="text-[32px] font-bold mb-7.5">{t("Checkout")}</h1>

                            <Form {...form}>
                                <form
                                    onSubmit={form.handleSubmit(onSubmit)}
                                    className="space-y-6"
                                >
                                    <Accordion
                                        type="multiple"
                                        value={openAccordion}
                                        onValueChange={setOpenAccordion}
                                        className="space-y-6"
                                    >
                                        {/* Buyer's Info */}
                                        <AccordionItem value="buyerinfo" className="mb-5 pb-0">
                                            <AccordionTrigger
                                                className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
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

                                        {/* Delivery */}
                                        <AccordionItem value="delivery" className="mb-5 pb-0">
                                            <AccordionTrigger
                                                className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                                                <span className="text-lg font-medium">{t("Delivery")}</span>
                                            </AccordionTrigger>
                                            <AccordionContent className="px-0 pb-0">
                                                <FormField
                                                    control={form.control}
                                                    name="deliveryMethod"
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

                                        {/* Payment Option */}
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
                                                                                    src="/images/Payme.png"
                                                                                    width={83}
                                                                                    height={50}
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

                                        {/* Address */}
                                        <AccordionItem value="address" className="mb-5 pb-0">
                                            <AccordionTrigger
                                                className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                                                <span className="text-lg font-medium">{t("Address")}</span>
                                            </AccordionTrigger>
                                            <AccordionContent className="px-0 pb-0">
                                                <FormField
                                                    control={form.control}
                                                    name="addressType"
                                                    render={({field}) => (
                                                        <FormItem className="mt-4">
                                                            <FormControl>
                                                                <RadioGroup
                                                                    onValueChange={field.onChange}
                                                                    defaultValue={field.value}
                                                                    className="space-y-4"
                                                                >
                                                                    <div
                                                                        className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
                                                                        <RadioGroupItem
                                                                            value="existing1"
                                                                            id="existing1"
                                                                            className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                                        />
                                                                        <Label
                                                                            htmlFor="existing1"
                                                                            className="text-base font-normal flex-1 text-[#000]"
                                                                        >
                                                                            Uzbekistan, Tashkent, Mirzo Ulug`bek,
                                                                            Ahmad Yugnakiy 30A 30, 100100
                                                                        </Label>
                                                                    </div>
                                                                    <div
                                                                        className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
                                                                        <RadioGroupItem
                                                                            value="existing2"
                                                                            id="existing2"
                                                                            className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                                        />
                                                                        <Label
                                                                            htmlFor="existing2"
                                                                            className="text-base font-normal flex-1 text-[#000]"
                                                                        >
                                                                            Uzbekistan, Tashkent, Mirzo Ulug`bek,
                                                                            Ahmad Yugnakiy 30A 30, 100100
                                                                        </Label>
                                                                    </div>
                                                                    <div
                                                                        className="flex items-start space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
                                                                        <RadioGroupItem
                                                                            value="new"
                                                                            id="new"
                                                                            className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                                        />
                                                                        <Label
                                                                            htmlFor="new"
                                                                            className="flex flex-col items-start text-base font-normal flex-1 text-[#000]"
                                                                        >
                                                                            <span>New address</span>
                                                                            {form.watch("addressType") === "new" && (
                                                                                <div className="w-full mt-6 space-y-4">
                                                                                    <div
                                                                                        className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                                                        <FormField
                                                                                            control={form.control}
                                                                                            name="province"
                                                                                            render={({field}) => (
                                                                                                <FormItem>
                                                                                                    <FormLabel
                                                                                                        className="text-sm text-gray-500 font-normal">
                                                                                                        Province
                                                                                                    </FormLabel>
                                                                                                    <Select
                                                                                                        onValueChange={
                                                                                                            field.onChange
                                                                                                        }
                                                                                                        defaultValue={field.value}
                                                                                                    >
                                                                                                        <FormControl
                                                                                                            className="w-full !h-12 cursor-pointer">
                                                                                                            <SelectTrigger
                                                                                                                className="h-12 border-[#DCDCDC] rounded-md bg-white">
                                                                                                                <SelectValue
                                                                                                                    placeholder="Tashkent.."/>
                                                                                                            </SelectTrigger>
                                                                                                        </FormControl>
                                                                                                        <SelectContent>
                                                                                                            <SelectItem
                                                                                                                value="tashkent">
                                                                                                                Tashkent
                                                                                                            </SelectItem>
                                                                                                            <SelectItem
                                                                                                                value="samarkand">
                                                                                                                Samarkand
                                                                                                            </SelectItem>
                                                                                                            <SelectItem
                                                                                                                value="bukhara">
                                                                                                                Bukhara
                                                                                                            </SelectItem>
                                                                                                        </SelectContent>
                                                                                                    </Select>
                                                                                                    <FormMessage/>
                                                                                                </FormItem>
                                                                                            )}
                                                                                        />
                                                                                        <FormField
                                                                                            control={form.control}
                                                                                            name="region"
                                                                                            render={({field}) => (
                                                                                                <FormItem>
                                                                                                    <FormLabel
                                                                                                        className="text-sm text-gray-500 font-normal">
                                                                                                        Region
                                                                                                    </FormLabel>
                                                                                                    <Select
                                                                                                        onValueChange={
                                                                                                            field.onChange
                                                                                                        }
                                                                                                        defaultValue={field.value}
                                                                                                    >
                                                                                                        <FormControl
                                                                                                            className="w-full !h-12 cursor-pointer">
                                                                                                            <SelectTrigger
                                                                                                                className="h-12 border-[#DCDCDC] rounded-md bg-white">
                                                                                                                <SelectValue
                                                                                                                    placeholder="Yunusabad.."/>
                                                                                                            </SelectTrigger>
                                                                                                        </FormControl>
                                                                                                        <SelectContent>
                                                                                                            <SelectItem
                                                                                                                value="yunusabad">
                                                                                                                Yunusabad
                                                                                                            </SelectItem>
                                                                                                            <SelectItem
                                                                                                                value="chilanzar">
                                                                                                                Chilanzar
                                                                                                            </SelectItem>
                                                                                                            <SelectItem
                                                                                                                value="mirzo-ulugbek">
                                                                                                                Mirzo
                                                                                                                Ulugbek
                                                                                                            </SelectItem>
                                                                                                        </SelectContent>
                                                                                                    </Select>
                                                                                                    <FormMessage/>
                                                                                                </FormItem>
                                                                                            )}
                                                                                        />
                                                                                        <FormField
                                                                                            control={form.control}
                                                                                            name="zip"
                                                                                            render={({field}) => (
                                                                                                <FormItem>
                                                                                                    <FormLabel
                                                                                                        className="text-sm text-gray-500 font-normal">
                                                                                                        Zip
                                                                                                    </FormLabel>
                                                                                                    <FormControl>
                                                                                                        <Input
                                                                                                            {...field}
                                                                                                            placeholder="100100"
                                                                                                            className="h-[45px]"
                                                                                                        />
                                                                                                    </FormControl>
                                                                                                    <FormMessage/>
                                                                                                </FormItem>
                                                                                            )}
                                                                                        />
                                                                                    </div>
                                                                                    <FormField
                                                                                        control={form.control}
                                                                                        name="address"
                                                                                        render={({field}) => (
                                                                                            <FormItem>
                                                                                                <FormLabel
                                                                                                    className="text-sm text-gray-500 font-normal">
                                                                                                    Address
                                                                                                </FormLabel>
                                                                                                <FormControl>
                                                                                                    <Input
                                                                                                        {...field}
                                                                                                        placeholder="Ahmad Yasaviy 27.."
                                                                                                        className="h-[45px]"
                                                                                                    />
                                                                                                </FormControl>
                                                                                                <FormMessage/>
                                                                                            </FormItem>
                                                                                        )}
                                                                                    />
                                                                                </div>
                                                                            )}
                                                                        </Label>
                                                                    </div>
                                                                </RadioGroup>
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                </form>
                            </Form>
                        </div>

                        {/* Right Column - Order Summary (Sticky) */}
                        <div className="max-w-[622px] w-full">
                            <div className="sticky top-8">
                                <Aside/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
