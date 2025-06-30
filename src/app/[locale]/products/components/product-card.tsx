"use client";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import get from "lodash/get";
import Favorite from "./favorite";
import helpers from "@/helpers";

const ProductCard = ({
  item,
  className = "",
}: {
  item: any;
  className?: string;
}) => {
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const promotion_group = get(item, "promotion_group") || { status: 0 };
  const promotion_group_percent = Number(
    get(item, "promotion_group.percent", 0)
  );
  const is_active_promotion_group =
    promotion_group.status === 1 &&
    promotion_group.start_date < currentTimestamp &&
    promotion_group.end_date > currentTimestamp;

  const price = get(item, "price") ? Number(item.price) : 0;

  return (
    <div
      className={cn(
        "product-card h-full border border-[#d8d8d8] rounded-[18px] flex flex-col",
        className
      )}
    >
      <div className="relative p-2.5 pr-[11px]">
        {is_active_promotion_group && (
          <Badge className="absolute top-2.5 left-2.5 w-[53px] h-[40px] p-0 bg-[#0ba95a] text-base  font-bold">
            -{promotion_group_percent}%
          </Badge>
        )}
        {item && <Favorite item={item} />}
        <Image
          src={get(item, "file.thumbnails.small.src") || "/images/product.png"}
          alt={get(item, "translate.name")}
          width={240}
          height={210}
          className="product-img w-full h-[210px] object-contain rounded-xl"
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between gap-2">
        <h3 className="product-title font-semibold text-base line-clamp-3">
          <Link href={`/products/detail/${get(item, "slug")}`}>
            {get(item, "translate.name")}
          </Link>
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            {is_active_promotion_group ? (
              <>
                <span className="text-third line-through text-base leading-[100%]">
                  {helpers.convertToReadable(price)} сум
                </span>
                <strong className="text-[#3AB57C] font-bold text-[21px] leading-[100%]">
                  {helpers.convertToReadable(
                    price - (price * promotion_group_percent) / 100
                  )}{" "}
                  сум
                </strong>
              </>
            ) : (
              <strong className="text-[#3AB57C] font-bold text-[21px] leading-[100%]">
                {helpers.convertToReadable(price)} сум
              </strong>
            )}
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
