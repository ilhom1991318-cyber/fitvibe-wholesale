import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { GoHeartFill } from "react-icons/go";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import get from "lodash/get";

const ProductCard = ({item, className}) => {
  const salePercent = get(item, 'promotion_group.percent');

  return (
    <div
      className={cn(
        "h-full border border-[#d8d8d8] rounded-[18px] flex flex-col",
        className
      )}
    >
      <div className="relative p-2.5 pr-[11px]">
        {salePercent && (
            <Badge className="absolute top-2.5 left-2.5 w-[53px] h-[40px] p-0 bg-[#0ba95a] text-base  font-bold">
              -{salePercent}%
            </Badge>
        )}
        <div className="absolute top-2.5 right-2.5 w-[24px] h-[24px] flex items-center justify-center cursor-pointer text-primary">
          <GoHeartFill size={22} color="#ff385c" />
        </div>
        <Image
          src={get(item, 'file.thumbnails.small.src') || "/images/product.png"}
          alt={get(item, 'translate.name')}
          width={240}
          height={210}
          className="product-img w-full h-[210px] object-contain rounded-xl"
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between gap-2">
        <h3 className="product-title font-semibold text-base line-clamp-3">
          <Link href={`/products/detail/${get(item, 'id')}`}>{get(item, 'translate.name')}</Link>
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-third line-through text-base leading-[100%]">
            </span>
            <strong className="text-[#3AB57C] font-bold text-[21px] leading-[100%]">
              {Number(get(item, 'price')).toLocaleString()} so’m
            </strong>
          </div>
          <Button className="product-add-to-bag w-[42px] h-[42px] cursor-pointer !p-0 rounded-full">
            <Image
              src={"/icons/bag.svg"}
              alt="Add to bag icon"
              width={18}
              height={18}
            />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
