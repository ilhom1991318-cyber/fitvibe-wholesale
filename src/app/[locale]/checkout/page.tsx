"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  surname: z.string().min(1, "Surname is required"),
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
  const [openAccordion, setOpenAccordion] = useState<string[]>(["buyerinfo"]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "Avaz",
      surname: "Jalilov",
      phone: "+99899 123 4455",
      addressType: "new",
      deliveryMethod: "delivery",
      paymentMethod: "card",
    },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <section className="pt-7.5">
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-12">
            {/* Left Column - Form */}
            <div className="grow">
              <h1 className="text-[32px] font-bold mb-7.5">Checkout</h1>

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
                      <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                        <span className="text-lg font-medium">
                          Buyer`s info
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pb-0">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem className="ga-[5px]">
                                <FormLabel className="text-sm text-[#11111180] font-normal">
                                  Name
                                </FormLabel>
                                <FormControl>
                                  <Input {...field} className="h-[45px]" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="surname"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm text-gray-500 font-normal">
                                  Surname
                                </FormLabel>
                                <FormControl>
                                  <Input {...field} className="h-[45px]" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm text-gray-500 font-normal">
                                  Phone number
                                </FormLabel>
                                <FormControl>
                                  <Input {...field} className="h-[45px]" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Address */}
                    <AccordionItem value="address" className="mb-5 pb-0">
                      <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                        <span className="text-lg font-medium">Address</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pb-0">
                        <FormField
                          control={form.control}
                          name="addressType"
                          render={({ field }) => (
                            <FormItem className="mt-4">
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="space-y-4"
                                >
                                  <div className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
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
                                  <div className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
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
                                  <div className="flex items-start space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]">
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
                                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <FormField
                                              control={form.control}
                                              name="province"
                                              render={({ field }) => (
                                                <FormItem>
                                                  <FormLabel className="text-sm text-gray-500 font-normal">
                                                    Province
                                                  </FormLabel>
                                                  <Select
                                                    onValueChange={
                                                      field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                  >
                                                    <FormControl className="w-full !h-12 cursor-pointer">
                                                      <SelectTrigger className="h-12 border-[#DCDCDC] rounded-md bg-white">
                                                        <SelectValue placeholder="Tashkent.." />
                                                      </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                      <SelectItem value="tashkent">
                                                        Tashkent
                                                      </SelectItem>
                                                      <SelectItem value="samarkand">
                                                        Samarkand
                                                      </SelectItem>
                                                      <SelectItem value="bukhara">
                                                        Bukhara
                                                      </SelectItem>
                                                    </SelectContent>
                                                  </Select>
                                                  <FormMessage />
                                                </FormItem>
                                              )}
                                            />
                                            <FormField
                                              control={form.control}
                                              name="region"
                                              render={({ field }) => (
                                                <FormItem>
                                                  <FormLabel className="text-sm text-gray-500 font-normal">
                                                    Region
                                                  </FormLabel>
                                                  <Select
                                                    onValueChange={
                                                      field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                  >
                                                    <FormControl className="w-full !h-12 cursor-pointer">
                                                      <SelectTrigger className="h-12 border-[#DCDCDC] rounded-md bg-white">
                                                        <SelectValue placeholder="Yunusabad.." />
                                                      </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                      <SelectItem value="yunusabad">
                                                        Yunusabad
                                                      </SelectItem>
                                                      <SelectItem value="chilanzar">
                                                        Chilanzar
                                                      </SelectItem>
                                                      <SelectItem value="mirzo-ulugbek">
                                                        Mirzo Ulugbek
                                                      </SelectItem>
                                                    </SelectContent>
                                                  </Select>
                                                  <FormMessage />
                                                </FormItem>
                                              )}
                                            />
                                            <FormField
                                              control={form.control}
                                              name="zip"
                                              render={({ field }) => (
                                                <FormItem>
                                                  <FormLabel className="text-sm text-gray-500 font-normal">
                                                    Zip
                                                  </FormLabel>
                                                  <FormControl>
                                                    <Input
                                                      {...field}
                                                      placeholder="100100"
                                                      className="h-[45px]"
                                                    />
                                                  </FormControl>
                                                  <FormMessage />
                                                </FormItem>
                                              )}
                                            />
                                          </div>
                                          <FormField
                                            control={form.control}
                                            name="address"
                                            render={({ field }) => (
                                              <FormItem>
                                                <FormLabel className="text-sm text-gray-500 font-normal">
                                                  Address
                                                </FormLabel>
                                                <FormControl>
                                                  <Input
                                                    {...field}
                                                    placeholder="Ahmad Yasaviy 27.."
                                                    className="h-[45px]"
                                                  />
                                                </FormControl>
                                                <FormMessage />
                                              </FormItem>
                                            )}
                                          />
                                        </div>
                                      )}
                                    </Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Delivery */}
                    <AccordionItem value="delivery" className="mb-5 pb-0">
                      <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                        <span className="text-lg font-medium">Delivery</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pb-0">
                        <FormField
                          control={form.control}
                          name="deliveryMethod"
                          render={({ field }) => (
                            <FormItem className="mt-4">
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="max-w-[374px] w-full p-6 flex border border-[#E4E7E9] rounded-[8px]"
                                >
                                  <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                    <Label
                                      htmlFor="delivery"
                                      className="mb-4 text-sm font-medium text-[#191C1F] cursor-pointer"
                                    >
                                      Delivery
                                    </Label>
                                    <RadioGroupItem
                                      value="delivery"
                                      id="delivery"
                                      className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                    />
                                  </div>

                                  <div className="w-[2px] h-[66px] bg-[#E4E7E9]"></div>
                                  <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                    <Label
                                      htmlFor="pickup"
                                      className="mb-4 text-sm font-medium text-[#191C1F] cursor-pointer"
                                    >
                                      Self pickup
                                    </Label>
                                    <RadioGroupItem
                                      value="pickup"
                                      id="pickup"
                                      className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                    />
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Payment Option */}
                    <AccordionItem value="payment" className="mb-5 pb-0">
                      <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                        <span className="text-lg font-medium">
                          Payment Option
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pb-0">
                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem className="mt-4">
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="max-w-[374px] w-full p-6 flex border border-[#E4E7E9] rounded-[8px]"
                                >
                                  <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                    <Label
                                      htmlFor="payme"
                                      className="mb-4 flex flex-col items-center text-sm font-medium text-[#191C1F] cursor-pointer"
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
                                      value="payme"
                                      id="payme"
                                      className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                    />
                                  </div>

                                  <div className="w-[2px] bg-[#E4E7E9]"></div>
                                  <div className="max-w-[160px] w-full mr-0 flex flex-col items-center space-x-2">
                                    <Label
                                      htmlFor="click"
                                      className="mb-4 flex flex-col items-center text-sm font-medium text-[#191C1F] cursor-pointer"
                                    >
                                      <Image
                                        src="/images/Click.png"
                                        width={77}
                                        height={50}
                                        alt="Payme"
                                      />
                                      <span>Click</span>
                                    </Label>
                                    <RadioGroupItem
                                      value="click"
                                      id="click"
                                      className="border border-[#C9CFD2] text-[#C9CFD2] [&_svg]:fill-white data-[state=checked]:border-4 data-[state=checked]:border-[#FA8232] data-[state=checked]:text-[#FA8232] cursor-pointer"
                                    />
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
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
                <Card className="p-5 border border-gray-200 rounded-[18px] shadow-none">
                  <CardContent className="p-0">
                    <div className="space-y-5">
                      {/* Product 1 */}
                      <div className="flex space-x-4">
                        <Image
                          src="/images/product-3.png"
                          width={100}
                          height={100}
                          alt="Poduct"
                          className="block border border-[#00000026] rounded-[8px]"
                        />
                        <div className="flex justify-between items-center grow">
                          <h3 className="max-w-[215px] w-full text-[18px] font-semibold text-gray-900 leading-normal">
                            21 Century, Calcium magnesium Zinc + D3
                          </h3>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-[18px] leading-normal font-medium text-[#FF385C]">
                              2x
                            </span>
                            <span className="text-[21px] font-medium leading-normal text-[#111111]">
                              68,899 so`m
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Product 2 */}
                      <div className="flex space-x-4">
                        <Image
                          src="/images/product-3.png"
                          width={100}
                          height={100}
                          alt="Poduct"
                          className="block border border-[#00000026] rounded-[8px]"
                        />
                        <div className="flex justify-between items-center grow">
                          <h3 className="max-w-[215px] w-full text-[18px] font-semibold text-gray-900 leading-normal">
                            21 Century, Calcium magnesium Zinc + D3
                          </h3>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-[18px] leading-normal font-medium text-[#FF385C]">
                              2x
                            </span>
                            <span className="text-[21px] font-medium leading-normal text-[#111111]">
                              68,899 so`m
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Summary */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-base text-[#141721]">
                            Umumiy:
                          </span>
                          <span className="text-2xl font-bold text-[#000]">
                            264,487 so`m
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-base text-[#141721]">
                            Yetkazib berish:
                          </span>
                          <span className="text-base text-[#000]">
                            15,899 so`m
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-base text-[#141721]">
                            Discount:
                          </span>
                          <span className="text-base text-[#000]">
                            -10,899 so`m
                          </span>
                        </div>
                      </div>

                      {/* Promo Code */}
                      <div className="flex">
                        <Input
                          placeholder="Promocode.."
                          className="w-full h-[49px] px-4 py-3 border border-[#e0e0e0] rounded-[50px] text-sm placeholder-[#7d7d7d] focus:outline-none focus:border-[#ff4d6d]"
                        />
                      </div>

                      <button className="w-full bg-[#FF385C] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors">
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
