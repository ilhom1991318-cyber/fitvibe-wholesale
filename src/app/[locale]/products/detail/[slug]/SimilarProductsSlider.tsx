import React, {useEffect, useState} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation} from "swiper/modules";
import ProductCard from "@/app/[locale]/products/components/product-card";
import {getAll} from "@/lib/api/api";
import get from "lodash/get";
import {useLocale} from "next-intl";
import {useSystem} from "@/context/system-context";

const SimilarProductsSlider = ({productData}) => {
    const category = get(productData, 'categories[0]');
    const hasExtraCategory = get(category, 'parent.parent.parent');
    const { system } = useSystem();
    const selectedShop = get(system, 'selectedShop');

    const [items, setItems] = useState([])
    const locale = useLocale();

    const getCategoryIds = () => {
        let ids = [];
        get(productData, 'categories', []).forEach(category => {
            const hasExtraCategory = get(category, 'parent.parent.parent');
            if(hasExtraCategory){
                ids = [...ids, category.id, category.parent_id]
            }else{
                ids = [...ids, category.id]
            }
        })
        return ids.join(",")
    }


    useEffect(() => {
        const url2 = selectedShop ? `/products?per_page=50&sort=recommended&include=file,translate&_l=${locale}&is_wholesale=1&shop_id=${selectedShop.id}` : `/products?per_page=50&sort=recommended&include=file,translate&_l=${locale}`;
        const url1 = selectedShop ? `/products?per_page=50&sort=recommended&include=file,translate&_l=${locale}&is_wholesale=1&shop_id=${selectedShop.id}&categories=${getCategoryIds()}` : `/products?per_page=50&sort=recommended&include=file,translate&_l=${locale}&categories=${getCategoryIds()}`
        if(productData){
            getAll<any>(category ? url1 : url2)
                .then((data) => {
                    const arr = get(data, 'data', []);
                    const filteredData = arr.filter(a => a.id !== productData.id);
                    setItems(filteredData);
                })
                .finally(() => {});
        }
    }, [productData]);
    return items.length > 0 ? (
        <div className="mb-12.5 pt-5 border-t border-[#d8d8d8]">
            <h2 className="mb-5 text-[32px] font-bold leading-[100%] text-[#000000]">
                Похожие товары
            </h2>
            <div className="relative">
                <div className="absolute top-1/2 left-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
                    <button className="swiper-button-prev-custom recommended-slider-prev">
                        ←
                    </button>
                </div>
                <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2 max-[1100px]:hidden">
                    <button className="swiper-button-next-custom recommended-slider-next">
                        →
                    </button>
                </div>

                <Swiper
                    modules={[Navigation]}
                    className={"products-slider"}
                    spaceBetween={20}
                    slidesPerView={5}
                    slidesPerGroup={2}
                    navigation={{
                        nextEl: ".recommended-slider-next",
                        prevEl: ".recommended-slider-prev",
                    }}
                    breakpoints={{
                        320: {
                            slidesPerView: 2,
                        },
                        768: {
                            slidesPerView: 3,
                        },
                        992: {
                            slidesPerView: 5,
                        },
                    }}
                >
                    {items.map((item, ind) => {
                        return (
                            <SwiperSlide key={ind}>
                                <ProductCard item={item} className=""/>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </div>
    ) : <div></div>;
};

export default SimilarProductsSlider;
