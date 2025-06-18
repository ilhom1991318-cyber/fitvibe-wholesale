"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Page = () => {
  const [openAccordion, setOpenAccordion] = useState<string[]>([]);
  return (
    <section className="space-y-5">
      <Card className="p-[15px] shadow-none border-[#DCDCDC] gap-0">
        <div className="flex items-center gap-[70px] mb-3.5">
          <strong className="font-semibold text-[21px] leading-[1] text-black">
            Order ID:
          </strong>
          <strong className="font-semibold text-[21px] leading-[1] text-black">
            132654
          </strong>
        </div>

        <div className="mb-[15px]">
          <div className="flex items-center gap-5.5">
            <span className="w-[135px] text-[#11111180] text-base">
              Status:
            </span>
            <div className="flex items-center gap-2.5">
              <Badge
                variant="default"
                className="py-2 px-[15px] rounded-[50px] bg-[#f7f8f7] text-[18px] font-medium leading-normal text-[#ff9211]"
              >
                On the way
              </Badge>
              <p>Updated 2024-10-01 18:48</p>
            </div>
          </div>
          <div className="flex items-center gap-5.5">
            <span className="w-[135px] text-[#11111180] text-base">
              Delivery date:
            </span>
            <p className="font-medium text-base">Monday, June 17</p>
          </div>
          <div className="flex items-center gap-5.5">
            <span className="w-[135px] text-[#11111180] text-base">
              Pickup point:
            </span>
            <p className="font-medium text-base">
              Tashkent city, Bogishamol st. 21
            </p>
          </div>
          <div className="flex items-center gap-5.5">
            <span className="w-[135px] text-[#11111180] text-base">
              Total price:
            </span>
            <p className="font-medium text-base">268,456 So’m</p>
          </div>
        </div>

        <Accordion
          type="multiple"
          value={openAccordion}
          onValueChange={setOpenAccordion}
          className="space-y-6"
        >
          <AccordionItem value="132654" className="pb-0">
            <AccordionTrigger className="px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
              <span className="text-lg font-medium">3 products</span>
            </AccordionTrigger>
            <AccordionContent className="pt-5 px-0 pb-0">
              {/* Product 1 */}
              <div className="mb-5 flex space-x-4">
                <Image
                  src="/images/product-3.png"
                  width={125}
                  height={125}
                  alt="Poduct"
                  className="block border border-[#00000026] rounded-[8px]"
                />
                <div className="flex justify-between items-center grow">
                  <div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Product name:
                      </span>
                      <p className="font-medium text-base">
                        21 Centruy, Calcium magnesium Zinc + D3
                      </p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Quantity:
                      </span>
                      <p className="font-medium text-base">1</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Package quantity:
                      </span>
                      <p className="font-medium text-base">30 count</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Potency:
                      </span>
                      <p className="font-medium text-base">5 mg</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Price:
                      </span>
                      <p className="font-medium text-base">68,899 so’m</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product 2 */}
              <div className="mb-5 flex space-x-4">
                <Image
                  src="/images/product-3.png"
                  width={125}
                  height={125}
                  alt="Poduct"
                  className="block border border-[#00000026] rounded-[8px]"
                />
                <div className="flex justify-between items-center grow">
                  <div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Product name:
                      </span>
                      <p className="font-medium text-base">
                        21 Centruy, Calcium magnesium Zinc + D3
                      </p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Quantity:
                      </span>
                      <p className="font-medium text-base">1</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Package quantity:
                      </span>
                      <p className="font-medium text-base">30 count</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Potency:
                      </span>
                      <p className="font-medium text-base">5 mg</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Price:
                      </span>
                      <p className="font-medium text-base">68,899 so’m</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Product 3 */}
              <div className="mb-5 flex space-x-4">
                <Image
                  src="/images/product-3.png"
                  width={125}
                  height={125}
                  alt="Poduct"
                  className="block border border-[#00000026] rounded-[8px]"
                />
                <div className="flex justify-between items-center grow">
                  <div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Product name:
                      </span>
                      <p className="font-medium text-base">
                        21 Centruy, Calcium magnesium Zinc + D3
                      </p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Quantity:
                      </span>
                      <p className="font-medium text-base">1</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Package quantity:
                      </span>
                      <p className="font-medium text-base">30 count</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Potency:
                      </span>
                      <p className="font-medium text-base">5 mg</p>
                    </div>
                    <div className="flex items-center gap-5.5">
                      <span className="w-[135px] text-[#11111180] text-base">
                        Price:
                      </span>
                      <p className="font-medium text-base">68,899 so’m</p>
                    </div>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
    </section>
  );
};

export default Page;
