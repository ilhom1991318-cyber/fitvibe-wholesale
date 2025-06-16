import { Button } from "@/components/ui/button";
import React from "react";
import { FaSort } from "react-icons/fa";
import ProductCard from "./product-card";
import Search from "@/components/ui/search";

const ProductsList = () => {
  return (
    <div>
      <Search className="mb-5" />

      <div className="flex items-center justify-between mb-5">
        <span className="font-medium text-base leading-[100%] text-primary">
          1-34 of 1324 results
        </span>
        <Button
          variant={"outline"}
          size={"lg"}
          className="border-[#1417214d] cursor-pointer rounded-[27px]"
        >
          Ascending
          <FaSort />
        </Button>
      </div>

      <ul className="grid grid-cols-4 max-[1400px]:grid-cols-3 grid-rows-[366px] gap-[21px_27px]">
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
        <li>
          <ProductCard />
        </li>
      </ul>

      <div className="mb-[137px] flex items-center justify-center">
        <Button
          variant="outline"
          className="w-[144px] h-[55px] mt-[28px] rounded-[27px] text-[21px] font-medium leading-[100%] text-[#141721] cursor-pointer"
        >
          Load more
        </Button>
      </div>
    </div>
  );
};

export default ProductsList;
