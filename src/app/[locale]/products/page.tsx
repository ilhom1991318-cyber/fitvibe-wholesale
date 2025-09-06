"use client";

import React from "react";
import Filter from "./components/filter";
import ProductsList from "./components/list";
import ProductsMobile from "./components/mobile";
import ProductsBannerSlider from "@/components/ProductsBannerSlider";
import { useSystem } from "@/context/system-context";

// import RecentlyViewed from "./recently-viewed";

const ProductsListPage = () => {
  const { system } = useSystem();

  return (
    <>
      <ProductsMobile />

      {/* Banner Slider - Only show when no shop is selected */}
      {system.selectedShop && (
        <div className="container max-[1100px]:hidden">
          <ProductsBannerSlider />
        </div>
      )}

      <section className="pt-12.5 max-[1100px]:hidden">
        <div className="container relative flex gap-5">
          <Filter />
          <div className="grow">
            <ProductsList activeCategory={null} />
          </div>
        </div>

        <div className="container">{/* <RecentlyViewed /> */}</div>
      </section>
    </>
  );
};

export default ProductsListPage;
