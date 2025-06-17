"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

const BrandsCarousel = () => {
  return (
    <section>
      <div className="container">
        <div className="">
          <Carousel
            opts={{
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 2000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="ml-1 !pt-[63px] !pb-[50px] [&_div]:mr-5">
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-[150px] pl-0">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 -translate-x-11 max-[1700px]:translate-x-20 cursor-pointer" />
            <CarouselNext className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 translate-x-11 max-[1700px]:-translate-x-20 cursor-pointer" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default BrandsCarousel;
