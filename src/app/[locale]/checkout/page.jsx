"use client";

import React, { useEffect, useState } from "react";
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
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { useUser } from "@/context/user-context";
import Aside from "./aside";
import BuyerInfo from "./buyerInfo";
import PaymentMethod from "./paymentMethod";
import { useSystem } from "../../../context/system-context";
import get from "lodash/get";
import DeliveryMethod from "./deliveryMethod";
import AddressForm from "../profile/address-form";
import { getStoreAddresses } from "@/lib/api/contacts";
import helpers from "@/helpers";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { useRouter, useParams } from "next/navigation";
import { getWithoutPagination } from "../../../lib/api/api";
import { ArrowLeft } from "lucide-react";
import FooterMobile from "../../../components/footer/footer-mobile";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone number is required"),
  address_id: z.number().nullable().optional(),
  branch_id: z.number().nullable().optional(),
  delivery_type: z.number().optional(),
  payment_type: z.number().optional(),
  price: z.number(),
});

export default function CheckoutPage() {
  const [openAccordion, setOpenAccordion] = useState([
    "buyerinfo",
    "delivery",
    "payment",
    "address",
  ]);
  const [isMobile, setIsMobile] = useState(false);
  const t = useTranslations("");
  const { user } = useUser();
  const { system, setSystem } = useSystem();
  const cartProducts = system.cart;
  const [storeAddresses, setStoreAddresses] = useState(null);
  const [cashbackAmount, setCashbackAmount] = useState("");
  const [referralAmount, setReferralAmount] = useState("");
  const [deliveryPriceStandard, setDeliveryPriceStandard] = useState(0);
  const addresses = get(system, "addresses", []);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const locale = params.locale; // This gets the current locale from the URL
  const unixTime = Math.floor(Date.now() / 1000);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      branch_id: null,
      address_id: null,
      delivery_type: 1,
      payment_type: 1,
    },
  });

  const loadCartProducts = () => {
    const token = localStorage.getItem("token");
    getWithoutPagination(
      `/profile/cart?include=product.productFiles.file,product.categories,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate&_t=${unixTime}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((data) => {
        setSystem((prev) => {
          return {
            ...prev,
            cart: data,
          };
        });
      })
      .catch(() => {});
  };

  const loadDeliveryProduct = () => {
    const token = localStorage.getItem("token");
    getWithoutPagination("/profile/get-delivery-price", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((data) => {
        setDeliveryPriceStandard(data ? data : 0);
      })
      .catch(() => {});
  };

  const onSubmit = async (data) => {
    const source = localStorage.getItem('source');
    if(!loading){
      try {
        // Add loading state
        setLoading(true);

        // Remove null values from data
        const cleanedData = Object.fromEntries(
            Object.entries(data).filter(([_, value]) => value !== null)
        );

        // Send POST request to create order
        await api.post("/profile/orders/wholesale", {
          ...cleanedData,
          billz_cashback: cashbackAmount,
          referral_cashback: referralAmount,
          source: source ? source : isMobile ? 'mobile_web' : 'desktop_web'
        });

        toast.success(t("Order created successfully!"));
        loadCartProducts();
        // Redirect to my-orders page with current locale based on mobile detection
        const ordersPath = isMobile ? `/${locale}/profile-mobile/orders` : `/${locale}/profile/my-orders`;
        router.push(ordersPath);
      } catch (error) {
        console.error("Error creating order:", error);
        const errorMessage =
            error.response?.data?.errorMessage || "Failed to create order";
        toast.error(t(errorMessage));
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadDeliveryProduct();
    getStoreAddresses()
      .then((response) => {
        setStoreAddresses(response.data);
      })
      .catch((error) => {
        console.error("Error fetching addresses:", error);
      });
  }, []);

  // Mobile detection effect
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1100);
    };

    // Check on mount
    checkMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (user) {
      let totalProducts = 0;

      cartProducts.forEach((item) => {
        const quantity = item.quantity;
        const price = get(item, 'product.wholesale_price') ? Number(item.product.wholesale_price) : 0;

        totalProducts += price * quantity;
      });

      const sum = totalProducts;
      form.reset({
        name: user.name || "",
        phone: user.phone || "",
        branch_id: null,
        address_id: null,
        delivery_type: 1,
        payment_type: 1,
        price: sum,
      });
    }
  }, [user, cartProducts]);

  const deliveryType = form.watch("delivery_type");
  const addressId = form.watch("address_id");
  const address = addresses.find((a) => a.id === addressId);
  // Add this useEffect after your existing useEffects
  useEffect(() => {
    // Clear address_id and branch_id when delivery_type changes
    form.setValue("address_id", null);
    form.setValue("branch_id", null);
  }, [deliveryType]);
  return (
    <div>
      <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
        <ArrowLeft size={24} color="white" onClick={() => router.back()} />
        <h2 className="text-base font-bold text-white">{t("Checkout")}</h2>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <section className="pt-7.5">
            <div className="min-h-screen bg-white">
              <div className="container mx-auto !py-8">
                <div className="flex gap-12 max-[900px]:flex-col">
                  {/* Left Column - Form */}
                  <div className="grow">
                    <div className="space-y-6">
                      <Accordion
                        type="multiple"
                        value={openAccordion}
                        onValueChange={setOpenAccordion}
                        className="space-y-6"
                      >
                        <BuyerInfo {...{ form }} />
                        <PaymentMethod {...{ form }} />
                        <DeliveryMethod {...{ form }} />

                        {/* Address */}

                        {deliveryType === 1 && (
                          <AccordionItem value="address" className="mb-5 pb-0">
                            <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                              <span className="text-lg font-medium">
                                {t("Address")}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="px-0 pb-0">
                              <FormField
                                control={form.control}
                                name="address_id"
                                render={({ field }) => (
                                  <FormItem className="mt-4">
                                    <FormControl>
                                      <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="space-y-4"
                                      >
                                        {addresses.map((address) => {
                                          return (
                                            <div
                                              key={address.id}
                                              className="cursor-pointer h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]"
                                            >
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
                                          );
                                        })}

                                        <AddressForm />
                                      </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </AccordionContent>
                          </AccordionItem>
                        )}
                        {deliveryType === 2 && (
                          <AccordionItem value="address" className="mb-5 pb-0">
                            <AccordionTrigger className="mb-5 px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                              <span className="text-lg font-medium">
                                {t("Branches")}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="px-0 pb-0">
                              <FormField
                                control={form.control}
                                name="branch_id"
                                render={({ field }) => (
                                  <FormItem className="mt-4">
                                    <FormControl>
                                      <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="space-y-4"
                                      >
                                        {storeAddresses.map((branch) => {
                                          return (
                                            <div
                                              key={branch.id}
                                              className="cursor-pointer h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]"
                                            >
                                              <RadioGroupItem
                                                value={branch.id}
                                                id={branch.id}
                                                className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                                              />
                                              <Label
                                                htmlFor={branch.id}
                                                className="text-base font-normal flex-1 text-[#000]"
                                              >
                                                {branch.address_ru}
                                              </Label>
                                            </div>
                                          );
                                        })}
                                      </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </AccordionContent>
                          </AccordionItem>
                        )}
                      </Accordion>
                    </div>
                  </div>

                  {/* Right Column - Order Summary (Sticky) */}
                  <div className="max-w-[622px] w-full max-[900px]:max-w-full">
                    <div className="sticky top-8">
                      <Aside
                        {...{
                          deliveryPriceStandard,
                          address,
                          loading,
                          cashbackAmount,
                          setCashbackAmount,
                          referralAmount,
                          setReferralAmount
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </form>
      </Form>
      <FooterMobile />
    </div>
  );
}
