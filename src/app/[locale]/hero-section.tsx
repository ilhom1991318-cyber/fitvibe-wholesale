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

const HeroSection = () => {
  return (
    <section>
      <Carousel className="w-full">
        <CarouselPrevious className="size-18 [&_svg]:!size-8 translate-x-20 z-20 cursor-pointer" />
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="pl-0">
              <Image
                src={"/images/hero-banner.png"}
                alt="Banner for Fit-vibe"
                width={1920}
                height={622}
                className="w-full h-[622px] object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext className="size-18 [&_svg]:!size-8 -translate-x-20 z-20 cursor-pointer" />
      </Carousel>
    </section>
  );
};

export default HeroSection;
