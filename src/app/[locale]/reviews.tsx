"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import type { SwiperRef } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronUp, ChevronDown } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: string;
  content: string;
  rating: number;
}

const Reviews = () => {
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
    <section className="relative h-[784px] bg-[url('/images/reviews-bg.png')] bg-cover bg-center bg-black/60 overflow-hidden">
      <div className="absolute inset-0 bg-black/60">
        <div className="container h-full flex items-center justify-between">
          <div className="max-w-[642px]">
            <h2 className="mb-5 text-white text-[64px] font-bold">Reviews</h2>
            <p className="mb-[55px] text-[21px] leading-[1.5] text-white">
              Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor
              volutpat. Elementum pellentesque habitasse tortor mollis. Nisi leo
              tellus arcu id ut sapien sed. Mauris sed at lectus id iaculis arcu
              sit dictumst donec. In id amet non venenatis.
            </p>
            <div className="flex items-center justify-center gap-[60px] [&_div]:flex [&_div]:flex-col [&_div]:items-center [&_div]:gap-2">
              <div>
                <Image
                  src="/icons/leaf.svg"
                  alt="A leaf"
                  width={56}
                  height={56}
                />
                <p className="text-[21px] leading-[1.5] text-white">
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
                <p className="text-[21px] leading-[1.5] text-white">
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
                <p className="text-[21px] leading-[1.5] text-white">
                  ullamcorper odio
                </p>
              </div>
            </div>
          </div>

          <div className="h-full relative">
            <Swiper
              ref={swiperRef}
              direction="vertical"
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
              modules={[Navigation, Pagination, Autoplay]}
              className="w-[606px] h-full"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <div className="h-full">
                    <Card className="border border-gray-200 h-full p-0">
                      <CardContent className="p-[45px] grow">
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

                        <p className="font-medium text-2xl text-[#111111]">
                          {testimonial.content}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            <div className="absolute bottom-14 right-4 z-50 flex flex-col gap-2">
              <button className="swiper-button-prev-custom h-8 w-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                <ChevronUp size={16} />
              </button>
              <button className="swiper-button-next-custom h-8 w-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                <ChevronDown size={16} />
              </button>
            </div>

            {/* Custom Pagination */}
            <div className="custom-pagination absolute !left-0 !right-auto -translate-x-[101px] z-10 flex items-center gap-1 rotate-90"></div>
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
