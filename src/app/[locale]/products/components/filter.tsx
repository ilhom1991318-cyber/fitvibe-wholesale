"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Search from "@/components/ui/search";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/slider";
import Categories from "./categories";

const Filter = () => {
  return (
    <div className="w-[365px] h-[900px] px-7.5 shrink-0 sticky top-0 overflow-auto">
      <h3 className="mb-7.5 text-4xl font-semibold text-black">Filters</h3>

      <Accordion type="multiple">
        <AccordionItem value="item-1">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <Categories />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Brands</AccordionTrigger>
          <AccordionContent className="pb-0">
            <div>
              <Search className="mb-[15px]" />
              <div>
                <label className="mb-[15px] flex items-center gap-2 cursor-pointer">
                  <Checkbox className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none" />
                  <span className="text-[#000000e0] font-medium text-base">
                    NOW Foods
                  </span>
                </label>
                <label className="mb-[15px] flex items-center gap-2 cursor-pointer">
                  <Checkbox className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none" />
                  <span className="text-[#000000e0] font-medium text-base">
                    California Gold Nutrition (359)
                  </span>
                </label>
                <label className="mb-[15px] flex items-center gap-2 cursor-pointer">
                  <Checkbox className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none" />
                  <span className="text-[#000000e0] font-medium text-base">
                    Swanson (359)
                  </span>
                </label>

                <Button
                  variant="ghost"
                  className="text-[#126cc5] cursor-pointer"
                >
                  +10 more
                </Button>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent className="pt-5 pb-0">
            <Slider
              min={0}
              max={1000000000}
              minStepsBetweenThumbs={1000}
              step={1000}
              formatLabel={(value) => `${value.toLocaleString("uz-UZ")} UZS`}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>Gender</AccordionTrigger>
          <AccordionContent className="pb-0">
            <div className="pt-[15px]">
              <label className="mb-[15px] flex items-center gap-2 cursor-pointer">
                <Checkbox className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none" />
                <span className="text-[#000000e0] font-medium text-base">
                  Man
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox className="w-4 h-4 data-[state=checked]:bg-[#1890ff] data-[state=checked]:border-none" />
                <span className="text-[#000000e0] font-medium text-base">
                  Woman
                </span>
              </label>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger>Age ranges</AccordionTrigger>
          <AccordionContent>NOW Foods (359)</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
          <AccordionTrigger>Flavor</AccordionTrigger>
          <AccordionContent>NOW Foods (359)</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-7">
          <AccordionTrigger>Other</AccordionTrigger>
          <AccordionContent>NOW Foods (359)</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-8">
          <AccordionTrigger>Weight</AccordionTrigger>
          <AccordionContent>NOW Foods (359)</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-9">
          <AccordionTrigger>Special offers</AccordionTrigger>
          <AccordionContent>NOW Foods (359)</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default Filter;
