import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const ProductTopMobileSkeleton = () => {
  return (
    <div className="mb-[30px] flex">
      <div className="mr-5">
        <Skeleton className="w-[493px] h-[466px] mb-5 rounded-lg" />
        <div className="w-[493px] grid grid-cols-4 grid-rows-[109px] gap-5 rounded-[18px]">
          <Skeleton className="" />
          <Skeleton className="" />
          <Skeleton className="" />
          <Skeleton className="" />
        </div>
      </div>

      <div className="max-w-[530px] w-full">
        <Skeleton className="h-[150px] mb-[35px]" />
        <Skeleton className="h-[25px] mb-[35px]" />
        <Skeleton className="h-[106px] mb-[35px]" />
        <Skeleton className="h-[145px]" />
      </div>

      <div className="max-w-[366px] w-full ml-auto">
        {" "}
        <Skeleton className="h-[293px]" />
      </div>
    </div>
  );
};

export default ProductTopMobileSkeleton;
