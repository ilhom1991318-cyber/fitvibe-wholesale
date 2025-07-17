"use client";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import type { SwiperRef } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Testimonial {
  id: string;
  content: string;
  rating: number;
}

const Reviews = () => {
  const [direction, setDirection] = useState<"horizontal" | "vertical">(
    "vertical"
  );

  const updateDirection = () => {
    if (window.innerWidth < 1100) {
      setDirection("horizontal");
    } else {
      setDirection("vertical");
    }
  };

  useEffect(() => {
    updateDirection(); // set initial
    window.addEventListener("resize", updateDirection);
    return () => window.removeEventListener("resize", updateDirection);
  }, []);

  const swiperRef = useRef<SwiperRef>(null);

  const testimonials: Testimonial[] = [
    {
      id: "1",
      content:
        "FitVibe's supplements have been a game-changer for my marathon training. I've seen a significant improvement in my endurance and recovery times.",
      rating: 5,
    },
    {
      id: "2",
      content:
        "As a fitness coach, I only recommend products I truly believe in. FitVibe's protein blend is now my top recommendation for all my clients.",
      rating: 5,
    },
    {
      id: "3",
      content:
        "The energy gels from FitVibe have become an essential part of my race day strategy. Clean ingredients and great taste!",
      rating: 4,
    },
    {
      id: "4",
      content:
        "I started using FitVibe's multivitamins after a friend's recommendation. My overall energy levels have improved and I feel much better during my morning runs.",
      rating: 5,
    },
    {
      id: "5",
      content:
        "FitVibe's recovery formula has helped me maintain my intensive yoga practice schedule without feeling fatigued. Highly recommended!",
      rating: 5,
    },
  ];

  return (
    <section
      className={cn(
        "relative h-[784px] bg-[url('/images/reviews-bg.png')] bg-cover bg-center bg-black/60 overflow-hidden",
        "mb-20 max-[1100px]:h-[426px]"
      )}
    >
      <div className="absolute inset-0 bg-black/60">
        <div
          className={cn(
            "container h-full flex items-center gap-5 justify-between",
            "max-[1100px]:flex-col max-[1100px]:!pt-[34px] max-[1100px]:!px-0"
          )}
        >
          <div className="w-full max-w-[642px] max-[1100px]:!px-5">
            <h2
              className={cn(
                "mb-5 text-white text-[64px] font-bold",
                "max-[1100px]:text-[24px] max-[1100px]:mb-[5px]"
              )}
            >
              Reviews
            </h2>
            <p
              className={cn(
                "mb-[55px] text-[21px] leading-[1.5] text-white",
                "max-[1100px]:text-[12px] max-[1100px]:mb-11"
              )}
            >
              Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor
              volutpat. Elementum pellentesque habitasse tortor mollis. Nisi leo
              tellus arcu id ut sapien sed. Mauris sed at lectus id iaculis arcu
              sit dictumst donec. In id amet non venenatis.
            </p>
            <div
              className={cn(
                "flex items-center justify-center gap-[60px] [&_div]:flex [&_div]:flex-col [&_div]:items-center [&_div]:gap-2",
                "max-[1100px]:hidden"
              )}
            >
              <div>
                <Image
                  src="/icons/leaf.svg"
                  alt="A leaf"
                  width={56}
                  height={56}
                />
                <p className="text-[21px] text-center leading-[1.5] text-white">
                  ullamcorper odio
                </p>
              </div>
              <div>
                <Image
                  src="/icons/brain.svg"
                  alt="A leaf"
                  width={56}
                  height={56}
                />
                <p className="text-[21px] text-center leading-[1.5] text-white">
                  ullamcorper odio
                </p>
              </div>
              <div>
                <Image
                  src="/icons/heart.svg"
                  alt="A Heart"
                  width={56}
                  height={56}
                />
                <p className="text-[21px] text-center leading-[1.5] text-white">
                  ullamcorper odio
                </p>
              </div>
            </div>
          </div>

          <div className="h-full relative">
            <Swiper
              ref={swiperRef}
              direction={direction}
              slidesPerView={2.2}
              spaceBetween={10}
              centeredSlides={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              loop={true}
              pagination={{
                clickable: true,
                el: ".custom-pagination",
                bulletClass: "swiper-pagination-bullet-custom",
                bulletActiveClass: "swiper-pagination-bullet-active-custom",
              }}
              navigation={{
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }}
              breakpoints={{
                320: {
                  slidesPerView: 1,
                },
                1100: {
                  slidesPerView: 2.2,
                },
              }}
              modules={[Navigation, Pagination, Autoplay]}
              className="w-[606px] h-full max-[1100px]:w-[100vw] max-[1100px]:h-auto max-[1100px]:!px-5"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <div className="h-full">
                    <Card className="border border-gray-200 h-full p-0">
                      <CardContent className="p-[45px] grow max-[1100px]:p-5">
                        <div className="flex mb-4">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={
                                i < testimonial.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }
                            />
                          ))}
                        </div>

                        <p
                          className={cn(
                            "font-medium text-2xl text-[#111111]",
                            "max-[1100px]:text-[14px] max-[1100px]:leading-[1.5]"
                          )}
                        >
                          {testimonial.content}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="custom-pagination absolute !left-0 !right-auto -translate-x-[101px] max-[1400px]:-translate-x-[65px] z-10 flex items-center gap-1 rotate-90 max-[1100px]:hidden"></div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet-custom {
          width: 13px;
          height: 13px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          transition: all 0.3s;
          cursor: pointer;
        }

        .swiper-pagination-bullet-active-custom {
          background: #ff385c;
          width: 16px;
          height: 16px;
          border-radius: 50%;
        }
      `}</style>
    </section>
  );
};

export default Reviews;
