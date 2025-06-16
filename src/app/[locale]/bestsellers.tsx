import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import CategoryFilter from "./categories";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "./products/components/product-card";

const Bestsellers = () => {
  return (
    <section className="bg-[#f7f8f7] overflow-hidden">
      <div className="pt-[55px] pb-[80px]">
        <div className="container !mb-[35px]">
          <h2 className="mb-[10px] font-bold text-[32px] leading-[100%] text-black">
            Bestsellers
          </h2>

          <div className="flex justify-between items-center mb-[30px]">
            <h4 className="text-[21px] leading-[1.5]">
              Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor
              volutpat.
            </h4>
            <Link
              href="/"
              className="flex items-center gap-[5px] text-[#FF385C] text-[21px] font-semibold"
            >
              <span>See all</span>
              <FaArrowRightLong />
            </Link>
          </div>

          <CategoryFilter />
        </div>
        <div className="container">
          <Carousel className="w-full [&_[data-slot=carousel-content]]:overflow-visible">
            <CarouselContent className="-ml-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <CarouselItem
                  key={index}
                  className="pl-5 md:basis-1/5 min-[1400px]:!basis-1/6"
                >
                  <ProductCard className="!h-[366px] bg-white" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 -translate-x-11 max-[1700px]:translate-x-20 cursor-pointer" />
            <CarouselNext className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 translate-x-11 max-[1700px]:-translate-x-20 cursor-pointer" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
