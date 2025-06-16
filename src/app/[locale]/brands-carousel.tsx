import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const BrandsCarousel = () => {
  return (
    <section>
      <div className="container">
        <div className="">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="!pt-[63px] !pb-[63px]">
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand1.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand2.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand3.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
                <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                  <Image
                    src="/images/brand4.png"
                    alt="Brand"
                    width={150}
                    height={72}
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="md:pl-5 basis-1/2 md:basis-1/3 lg:basis-1/7 min-[1500px]:!basis-1/9">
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
