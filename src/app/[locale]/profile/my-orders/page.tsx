import Image from "next/image";
import React from "react";
import { Badge } from "@/components/ui/badge";

const Page = () => {
  return (
    <section className="space-y-5">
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
          <div>
            <Badge
              variant="default"
              className="py-2 px-[15px] rounded-[50px] bg-[#f7f8f7] text-[18px] font-medium leading-normal text-[#ff9211]"
            >
              On the way
            </Badge>
          </div>
          <div className="flex items-center gap-[5px] justify-between mt-2">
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
          <div>
            <Badge
              variant="default"
              className="py-2 px-[15px] rounded-[50px] bg-[#f7f8f7] text-[18px] font-medium leading-normal text-[#0ba95a]"
            >
              Delivered
            </Badge>
          </div>
          <div className="flex items-center gap-[5px] justify-between mt-2">
            <span className="text-[18px] leading-normal font-medium text-[#FF385C]">
              2x
            </span>
            <span className="text-[21px] font-medium leading-normal text-[#111111]">
              <span className="block text-right line-through text-base text-[#11111180]">
                78,899 so’m
              </span>
              <span className="block">68,899 so`m</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
