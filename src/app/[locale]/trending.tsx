import Link from "next/link";
import React from "react";
import {FaArrowRightLong} from "react-icons/fa6";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "./products/components/product-card";
import {useTranslations} from "next-intl";
import get from 'lodash/get';

const Trending = ({items}) => {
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
                            href="/"
                            className="flex items-center gap-[5px] text-[#FF385C] text-[21px] font-semibold"
                        >
                            <span>{t("See all")}</span>
                            <FaArrowRightLong/>
                        </Link>
                    </div>
                </div>
                <div className="container">
                    <Carousel className="w-full">
                        <CarouselContent className="-ml-5">
                            {items.map((item, index) => (
                                <CarouselItem
                                    key={index}
                                    className="pl-5 md:basis-1/2 lg:basis-1/6"
                                >
                                    <ProductCard
                                        item={item}
                                        className=""/>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious
                            className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 -translate-x-11 max-[1700px]:translate-x-20 cursor-pointer"/>
                        <CarouselNext
                            className="w-18 h-18 [&_svg]:!w-8 [&_svg]:!h-8 translate-x-11 max-[1700px]:-translate-x-20 cursor-pointer"/>
                    </Carousel>
                </div>
            </div>
        </section>
    );
};

export default Trending;
