'use client';
import Link from "next/link";
import React from "react";
import {FaArrowRightLong} from "react-icons/fa6";
import ProductCard from "./products/components/product-card";
import {useTranslations} from "next-intl";
import {Swiper, SwiperSlide} from "swiper/react";
import { Navigation } from 'swiper/modules';

const Trending = ({ items }: { items: any[] }) => {
    const t = useTranslations("");

    return (
        <section>
            <div className="pt-[55px] pb-[80px]">
                <div className="container !mb-[35px]">
                    <div className="flex justify-between items-center mb-[30px]">
                        <h2 className="font-bold text-[32px] leading-[100%] text-black">
                            {t("Сегодня в трендах")}
                        </h2>
                        <Link
                            href="/products?sort=bestsellers"
                            className="flex items-center gap-[5px] text-[#FF385C] text-[21px] font-semibold"
                        >
                            <span>{t("See all")}</span>
                            <FaArrowRightLong/>
                        </Link>
                    </div>
                </div>
                <div className="container">
                    <div className="relative">
                        <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2">
                            <button className="swiper-button-prev-custom trending-slider-prev">←</button>
                        </div>
                        <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2">
                            <button className="swiper-button-next-custom trending-slider-next">→</button>
                        </div>

                        <Swiper
                            modules={[Navigation]}
                            className={'products-slider'}
                            spaceBetween={20}
                            slidesPerView={5}
                            slidesPerGroup={2}
                            navigation={{
                                nextEl: '.trending-slider-next',
                                prevEl: '.trending-slider-prev',
                            }}
                            breakpoints={{
                                320: {
                                    slidesPerView: 2,
                                },
                                768: {
                                    slidesPerView: 3,
                                },
                                992: {
                                    slidesPerView: 5
                                }
                            }}
                        >
                            {items.map((item,ind) => {
                                return(
                                    <SwiperSlide key={ind}>
                                        <ProductCard
                                            item={item}
                                            className=""/>
                                    </SwiperSlide>
                                )
                            })}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trending;
