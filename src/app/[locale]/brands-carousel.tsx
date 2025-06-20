"use client";
import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { getBrends } from "@/lib/api/brends";
import { Brend } from "@/types/brends";

const BrandsCarousel = () => {
  const [brends, setBrands] = useState<Brend[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getBrends()
      .then((res) => setBrands(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load brands.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <div className="container">
        <div>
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
              {loading
                ? Array.from({ length: 8 }).map((_, idx) => (
                    <CarouselItem className="basis-[150px] pl-0" key={idx}>
                      <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]"></div>
                    </CarouselItem>
                  ))
                : error
                ? null
                : brends.map((brend) => (
                    <CarouselItem className="basis-[150px] pl-0" key={brend.id}>
                      <div className="flex items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]">
                        <Image
                          src={
                            brend.file?.thumbnails?.normal?.src ||
                            brend.file?.thumbnails?.small?.src ||
                            brend.file?.thumbnails?.icon?.src ||
                            "/images/brand-placeholder.png"
                          }
                          alt={brend.name_en || brend.name_ru || "Brand"}
                          width={120}
                          height={48}
                          className="object-contain"
                        />
                      </div>
                    </CarouselItem>
                  ))}
              {/* Static demo brands as fallback if error */}
              {!loading && !brends.length && !error && (
                <>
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
                </>
              )}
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
