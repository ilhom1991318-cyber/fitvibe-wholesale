import React from "react";

import Filter from "./components/filter";
import ProductsList from "./components/list";
import RecentlyViewed from "./recently-viewed";

const ProductsListPage = () => {
  return (
    <section className="pt-12.5">
      <div className="container relative flex gap-5">
        <Filter />
        <div className="grow">
          <ProductsList />
        </div>
      </div>

      <div className="container">
        <RecentlyViewed />
      </div>
    </section>
  );
};

export default ProductsListPage;
