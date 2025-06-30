import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
// import ProductCard from "../components/product-card";

const RecentlyViewed = () => {
  return (
    <div className="mb-12.5 pt-5 border-t border-[#d8d8d8]">
      <h2 className="mb-5 text-[32px] font-bold leading-[100%] text-[#000000]">
        Recently viewed
      </h2>
      <Carousel className="w-full">
        <CarouselContent className="-ml-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem
              key={index}
              className="pl-5 md:basis-1/3 min-[1300px]:!basis-1/4"
            >
              {/*<ProductCard*/}
              {/*  id={index}*/}
              {/*  image="sfds"*/}
              {/*  name="fewfwe"*/}
              {/*  price="4"*/}
              {/*  className="[&_.product-img]:h-[302px] [&_.product-title]:text-[21px] [&_.product-title]:font-bold [&_.product-add-to-bag]:w-[58px] [&_.product-add-to-bag]:h-[58px]"*/}
              {/*/>*/}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 -translate-x-11 max-[1700px]:translate-x-2 cursor-pointer" />
        <CarouselNext className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 translate-x-11 max-[1700px]:-translate-x-2 cursor-pointer" />
      </Carousel>
    </div>
  );
};

export default RecentlyViewed;
