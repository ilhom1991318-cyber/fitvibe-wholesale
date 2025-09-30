"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getBrends } from "@/lib/api/brends";
import { Brend } from "@/types/brends";
import Autoplay from "embla-carousel-autoplay";

const BrandsCarousel = ({ shop_id }: { shop_id?: string | number }) => {
  const [brends, setBrands] = useState<Brend[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getBrends({ include: "file", limit: 100, extra: { shop_id } })
      .then((res) => setBrands(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load brands.");
      })
      .finally(() => setLoading(false));
  }, [shop_id]);

  return brends.length > 0 ? (
    <section className="max-[1100px]:hidden">
      <div className="container">
        <div>
          <Carousel
            opts={{
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 6000,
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
                      <Link
                        href={`/products?filter[brand_ids]=${brend.id}`}
                        className="flex text-center items-center justify-center w-[150px] h-[72px] bg-white shadow-[0px_13px_25px_0px_#00000014] rounded-[8px]"
                      >
                        {brend.file ? (
                          <img
                            src={brend.file?.thumbnails?.small?.src}
                            alt={brend.name_en || brend.name_ru || "Brand"}
                            className="object-contain max-w-[70%] max-h-[100%]"
                          />
                        ) : (
                          <span className="max-w-[70%] items-center">
                            {brend.name_ru}
                          </span>
                        )}
                      </Link>
                    </CarouselItem>
                  ))}
            </CarouselContent>
            <CarouselPrevious className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 -translate-x-11 max-[1700px]:translate-x-20 cursor-pointer" />
            <CarouselNext className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 translate-x-11 max-[1700px]:-translate-x-20 cursor-pointer" />
          </Carousel>
        </div>
      </div>
    </section>
  ) : <div></div>;
};

export default BrandsCarousel;
