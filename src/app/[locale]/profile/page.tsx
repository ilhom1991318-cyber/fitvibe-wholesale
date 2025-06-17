"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FaRegTrashAlt } from "react-icons/fa";
import { AiOutlineEdit } from "react-icons/ai";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const uzbekPhoneSchema = z
  .string()
  .regex(
    /^\+998\d{9}$/,
    "Phone number must start with +998 and be 13 digits long"
  );

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  surname: z.string().min(1, "Surname is required"),
  phonenumber: uzbekPhoneSchema,
  province_id: z.string().optional(),
  region_id: z.string().optional(),
  zip_code: z.string().optional(),
  address: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const Page = () => {
  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      surname: "",
      phonenumber: "",
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    console.log(data);
  };

  return (
    <section>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex items-start gap-20"
        >
          <div className="max-w-[236px] w-full">
            <Avatar className="size-[236px] mb-3.5">
              <AvatarImage src="" alt="@shadcn" />
              <AvatarFallback className="flex items-end justify-center">
                <Image
                  src="/images/avatar-fallback.png"
                  alt="Avatar fallback"
                  width={148}
                  height={195}
                />
              </AvatarFallback>
            </Avatar>

            <div className="flex items-center justify-center gap-3">
              <Button
                type="button"
                className="h-[39px] rounded-[27px] cursor-pointer"
                variant={"outline"}
              >
                <FaRegTrashAlt />

                <span>Remove</span>
              </Button>
              <Button
                type="button"
                className="h-[39px] rounded-[27px] cursor-pointer bg-[#ff385c]"
                variant={"destructive"}
              >
                <AiOutlineEdit />

                <span>Edit</span>
              </Button>
            </div>
          </div>

          <div className="grow">
            <h3 className="mb-5 font-semibold text-[21px] leading-normal">
              About me
            </h3>
            <div className="mb-5 grid grid-cols-3 gap-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-500 font-normal">
                      Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Jalilov.."
                        className="h-[45px] border-[#DCDCDC]"
                      />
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
                      <Input
                        {...field}
                        placeholder="Jalilov.."
                        className="h-[45px] border-[#DCDCDC]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phonenumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-500 font-normal">
                      Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="+998(99)"
                        className="h-[45px] border-[#DCDCDC]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <h3 className="mb-5 font-semibold text-[21px] leading-normal">
              Address
            </h3>

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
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
                          Uzbekistan, Tashkent, Mirzo Ulug`bek, Ahmad Yugnakiy
                          30A 30, 100100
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
                          Uzbekistan, Tashkent, Mirzo Ulug`bek, Ahmad Yugnakiy
                          30A 30, 100100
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

                          <div className="w-full mt-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <FormField
                                control={form.control}
                                name="province_id"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-sm text-gray-500 font-normal">
                                      Province
                                    </FormLabel>
                                    <Select
                                      onValueChange={field.onChange}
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
                                name="region_id"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-sm text-gray-500 font-normal">
                                      Region
                                    </FormLabel>
                                    <Select
                                      onValueChange={field.onChange}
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
                                name="zip_code"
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
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </form>
      </Form>
    </section>
  );
};

export default Page;
