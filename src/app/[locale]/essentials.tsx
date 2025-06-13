"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

const Essentials = () => {
  return (
    <section className="pt-[114px] pb-[164px] bg-primary bg-[url('/images/essentials-decoration.png')] bg-no-repeat overflow-hidden">
      <div className="container">
        <h2 className="mb-2.5 font-bold text-5xl leading-[1] text-secondary">
          Wellness Essentials for the Sport of Life
        </h2>
        <p className="mb-[57px] text-[21px] leading-[1.5] text-secondary">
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
                className="pl-5 md:basis-1/2 lg:basis-1/4"
              >
                <div className="relative rounded-[18px] overflow-hidden">
                  <Image
                    src="/images/essentials1.png"
                    alt="A man talking about fit-vibe"
                    width={365}
                    height={505}
                  />

                  <button className="absolute left-[50%] top-[50%] translate-[-50%] flex items-center justify-center w-[118px] h-[118px] bg-[#ffffff33] border-[#ffffff33] rounded-full backdrop-blur-[5px] cursor-pointer">
                    <Image
                      src="/icons/play.svg"
                      alt="Play button"
                      width={33}
                      height={33}
                    />
                  </button>

                  <div className="absolute bottom-0 left-0 right-0 p-7.5 text-secondary">
                    <h4 className="mb-1.5 font-bold text-2xl leading-[1]">
                      Lorem ipsun dolor
                    </h4>
                    <p>Et ut non rhoncus enim tellus lacinia</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Essentials;
