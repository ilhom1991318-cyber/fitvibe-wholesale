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
    FormMessage,
} from "@/components/ui/form";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";
import {Label} from "@/components/ui/label";
import {useTranslations} from "next-intl";
import {useUser} from "@/context/user-context";
import Aside from "./aside";
import BuyerInfo from "./buyerInfo";
import PaymentMethod from "./paymentMethod";
import {useSystem} from "../../../context/system-context";
import get from "lodash/get";
import DeliveryMethod from "./deliveryMethod";

const formSchema = z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(1, "Phone number is required"),
    address_id: z.enum(["existing1", "existing2", "new"]),
    branch_id: z.number().optional(),
    delivery_type: z.number().optional(),
    payment_type: z.number().optional(),
    price: z.string().optional(),
});


export default function CheckoutPage() {
    const [openAccordion, setOpenAccordion] = useState(["buyerinfo", "delivery", "payment", "address"]);
    const t = useTranslations("");
    const {user} = useUser();
    const {system} = useSystem();
    const addresses = get(system, 'addresses', [])
    const [open, setOpen] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            phone: '',
            branch_id: "",
            address_id: "",
            delivery_type: 1,
            payment_type: 1,
        },
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    useEffect(() => {
        if(user){
            form.reset({
                name: user.name || "",
                phone: user.phone || "",
                branch_id: "",
                address_id: "",
                delivery_type: 1,
                payment_type: 1,
            });
        }
    }, [user])

    const deliveryType = form.watch('delivery_type');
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
                                        <BuyerInfo {...{form}}/>
                                        <PaymentMethod {...{form}}/>
                                        <DeliveryMethod {...{form}}/>

                                        {/* Address */}

                                        {deliveryType === 1 && (
                                            <AccordionItem value="address" className="mb-5 pb-0">
                                                <AccordionTrigger
                                                    className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                                                    <span className="text-lg font-medium">{t("Address")}</span>
                                                </AccordionTrigger>
                                                <AccordionContent className="px-0 pb-0">
                                                    <FormField
                                                        control={form.control}
                                                        name="address_id"
                                                        render={({field}) => (
                                                            <FormItem className="mt-4">
                                                                <FormControl>
                                                                    <RadioGroup
                                                                        onValueChange={field.onChange}
                                                                        defaultValue={field.value}
                                                                        className="space-y-4"
                                                                    >
                                                                        {addresses.map(address => {
                                                                            return(
                                                                                <div
                                                                                    key={address.id}
                                                                                    className="cursor-pointer h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
                                                                                    <RadioGroupItem
                                                                                        value={address.id}
                                                                                        id={address.id}
                                                                                        className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                                                    />
                                                                                    <Label
                                                                                        htmlFor={address.id}
                                                                                        className="text-base font-normal flex-1 text-[#000]"
                                                                                    >
                                                                                        {address.address}
                                                                                    </Label>
                                                                                </div>
                                                                            )
                                                                        })}

                                                                        <div className="flex items-start space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]" onClick={() => {
                                                                            setOpen(true)
                                                                        }}>
                                                                            <RadioGroupItem
                                                                                value="new"
                                                                                id="new"
                                                                                className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                                                            />
                                                                            <Label
                                                                                htmlFor="new"
                                                                                className="flex flex-col items-start text-base font-normal flex-1 text-[#000]"
                                                                            >
                                                                                <span>{t("New address")}</span>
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
                                        )}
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
