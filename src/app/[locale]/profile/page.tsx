"use client";
import React, { useEffect, useState } from "react";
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
import { useUser } from "@/context/user-context";
import { get } from "lodash";
import { UploadedFile, uploadFile } from "@/lib/api/file";
import { updateUser } from "@/lib/api/user";

const uzbekPhoneSchema = z
  .string()
  .regex(
    /^\+998\d{9}$/,
    "Phone number must start with +998 and be 13 digits long"
  );

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  file_id: z.number().optional(),
  phonenumber: uzbekPhoneSchema,
  address: z.string().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

const Page = () => {
  const { user } = useUser();
  const userId = get(user, "id", null);
  const [file, setFile] = useState<UploadedFile | null>(null);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      phonenumber: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        phonenumber: user.phone,
      });
      setFile(user.file || null);
    }
  }, [userId]);

  const onSubmit = (data: ProfileFormData) => {
    updateUser(data).then((data) => {
      console.log(data);
    });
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
                  src={
                    file
                      ? (file.thumbnails.normal?.src as string)
                      : "/images/avatar-fallback.png"
                  }
                  alt="Avatar fallback"
                  width={148}
                  height={195}
                  className="w-full h-full object-cover"
                />
              </AvatarFallback>
            </Avatar>

            <div className="flex items-center justify-center gap-3">
              <Button
                type="button"
                className="h-[39px] rounded-[27px] cursor-pointer"
                variant={"outline"}
                onClick={() => {
                  setFile(null);
                  form.setValue("file_id", undefined);
                }}
              >
                <FaRegTrashAlt />

                <span>Remove</span>
              </Button>
              <Label htmlFor="picture">
                <div className="h-[39px] p-[10px_20px] flex items-center gap-[5px] rounded-[27px] cursor-pointer bg-[#ff385c] text-white">
                  <AiOutlineEdit />

                  <span>Edit</span>
                </div>
              </Label>
              <Input
                id="picture"
                type="file"
                className="hidden"
                onChange={(event) => {
                  if (event.target.files && event.target.files[0]) {
                    uploadFile(event.target.files[0]).then((res) => {
                      form.setValue("file_id", res.id);
                      setFile(res);
                    });
                  }
                }}
              />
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

            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-[21px] leading-normal">
                Address
              </h3>
              <Button type="button" className="cursor-pointer">
                + Add new address
              </Button>
            </div>

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem className="mt-4 mb-5">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="space-y-4"
                    >
                      {user?.addresses &&
                        user.addresses.length > 0 &&
                        user.addresses.map((adr) => {
                          return (
                            <div
                              key={adr.id}
                              className="h-[58px] flex items-center space-x-3 p-4 border border-[#dcdcdc] rounded-[8px]"
                            >
                              <RadioGroupItem
                                value={adr.id.toString()}
                                id={`existing-${adr.id}`}
                                className="mr-[31px] size-5 border-[#49454F] border-[2px] data-[state=checked]:border-[#FF385C]"
                              />
                              <Label
                                htmlFor={`existing-${adr.id}`}
                                className="text-base font-normal flex-1 text-[#000]"
                              >
                                {adr.address}
                              </Label>
                            </div>
                          );
                        })}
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

            <div className="mb-10 flex justify-end">
              <Button type="submit" className="w-full cursor-pointer">
                Save
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </section>
  );
};

export default Page;
