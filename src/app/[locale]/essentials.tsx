"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

const Essentials = () => {
  return (
    <div className="relative">
      <section
        className={cn(
          "pt-[114px] pb-[164px] bg-primary bg-[url('/images/essentials-decoration.png')] bg-no-repeat overflow-hidden",
          "max-md:pt-[27px] max-md:pb-[43px] max-md:bg-none max-md:before:bg-[url('/images/essentials-decoration.png')] before:block before:w-[109px] before:h-[106px] before:bg-no-repeat before:bg-cover before:absolute before:top-0 before:right-0 before:rotate-[90deg]"
        )}
      >
        <div className="container">
          <h2
            className={cn(
              "mb-2.5 font-bold text-5xl leading-[1] text-secondary",
              "max-md:text-2xl max-md:leading-[1] max-md:mb-[5px]"
            )}
          >
            Wellness Essentials for the Sport of Life
          </h2>
          <p
            className={cn(
              "mb-[57px] text-[21px] leading-[1.5] text-secondary",
              "max-md:text-[12px] max-md:mb-2.5"
            )}
          >
            Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor
            volutpat.
          </p>

          <Carousel
            className="w-full [&_[data-slot=carousel-content]]:overflow-visible"
            plugins={[
              Autoplay({
                delay: 2000,
              }),
            ]}
          >
            <CarouselContent className="-ml-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <CarouselItem
                  key={index}
                  className="pl-5 basis-1/2 lg:basis-1/4"
                >
                  <div className="relative rounded-[18px] overflow-hidden max-md:rounded-[8px]">
                    <Image
                      src="/images/essentials1.png"
                      alt="A man talking about fit-vibe"
                      width={365}
                      height={505}
                    />

                    <button
                      className={cn(
                        "absolute left-[50%] top-[50%] translate-[-50%] flex items-center justify-center w-[118px] h-[118px] bg-[#ffffff33] border-[#ffffff33] rounded-full backdrop-blur-[5px] cursor-pointer",
                        "max-md:size-[51px]"
                      )}
                    >
                      <Image
                        src="/icons/play.svg"
                        alt="Play button"
                        width={33}
                        height={33}
                        className="max-md:size-[18px]"
                      />
                    </button>

                    <div
                      className={cn(
                        "absolute bottom-0 left-0 right-0 p-7.5 text-secondary",
                        "max-md:p-2.5"
                      )}
                    >
                      <h4
                        className={cn(
                          "mb-1.5 font-bold text-2xl leading-[1]",
                          "max-md:text-[14px]"
                        )}
                      >
                        Lorem ipsun dolor
                      </h4>
                      <p className="max-md:text-[12px]">
                        Et ut non rhoncus enim tellus lacinia
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>
    </div>
  );
};

export default Essentials;
