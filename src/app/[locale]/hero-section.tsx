// import React from "react";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
// import Image from "next/image";

// const HeroSection = () => {
//   return (
//     <section>
//       <Carousel className="w-full">
//         <CarouselPrevious className="size-18 [&_svg]:!size-8 translate-x-20 z-20 cursor-pointer" />
//         <CarouselContent>
//           {Array.from({ length: 5 }).map((_, index) => (
//             <CarouselItem key={index} className="pl-0">
//               <Image
//                 src={"/images/hero-banner.png"}
//                 alt="Banner for Fit-vibe"
//                 width={1920}
//                 height={622}
//                 className="w-full h-[622px] object-cover"
//               />
//             </CarouselItem>
//           ))}
//         </CarouselContent>
//         <CarouselNext className="size-18 [&_svg]:!size-8 -translate-x-20 z-20 cursor-pointer" />
//       </Carousel>
//     </section>
//   );
// };

// export default HeroSection;

"use client";

import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";

const HeroSection = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const totalSlides = 5;

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    onSelect();

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="relative">
      <Carousel setApi={setApi} className="w-full">
        <CarouselPrevious className="size-18 [&_svg]:!size-8 translate-x-20 z-20 cursor-pointer" />
        <CarouselContent>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <CarouselItem key={index} className="pl-0">
              <Image
                src={"/images/hero-banner.png"}
                alt={`Banner ${index + 1}`}
                width={1920}
                height={622}
                className="w-full h-[622px] object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext className="size-18 [&_svg]:!size-8 -translate-x-20 z-20 cursor-pointer" />
      </Carousel>

      {/* Pagination Dots */}
      <div className="absolute bottom-[54px] left-[50%] translate-x-[-50%] flex justify-center mt-4 space-x-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-colors border",
              selectedIndex === index
                ? "bg-[#ff385c] border-[#f385c]"
                : "bg-white border-[#d5d5d5]"
            )}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
