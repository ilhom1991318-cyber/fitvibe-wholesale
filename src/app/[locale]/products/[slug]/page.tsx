'use client';
import React, {useState} from "react";

import ProductsList from "../components/list";
import Filter from "./filter";
import ProductsMobile from "../components/mobile";
import { useSystem } from "@/context/system-context";
// import RecentlyViewed from "./recently-viewed";

const ProductsListPage = () => {
    const [activeCategory, setActiveCategory] = useState(null)
    const { system } = useSystem();

    return (
        <>
            <ProductsMobile/>

            <section className="pt-12.5 max-[1100px]:hidden">
                <div className="container relative flex gap-5">
                    <Filter {...{setActiveCategory}}/>
                    <div className="grow">
                        <ProductsList {...{activeCategory}}/>
                    </div>
                </div>

                <div className="container">{/* <RecentlyViewed /> */}</div>
            </section>
        </>
    );
};

export default ProductsListPage;
