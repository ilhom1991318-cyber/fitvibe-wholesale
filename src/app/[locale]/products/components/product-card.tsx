import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { GoHeartFill } from "react-icons/go";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useLocale } from "next-intl";

type ProductCardProps = {
  id: number;
  name: string;
  price: string;
  image: string;
  className?: string;
};

const ProductCard = ({
  id,
  name,
  price,
  image,
  className,
}: ProductCardProps) => {
  const locale = useLocale();
  return (
    <div
      className={cn(
        "h-full border border-[#d8d8d8] rounded-[18px] flex flex-col",
        className
      )}
    >
      <div className="relative p-2.5 pr-[11px]">
        <Badge className="absolute top-2.5 left-2.5 w-[53px] h-[40px] p-0 bg-[#0ba95a] text-base  font-bold">
          -10%
        </Badge>
        <div className="absolute top-2.5 right-2.5 w-[24px] h-[24px] flex items-center justify-center cursor-pointer text-primary">
          <GoHeartFill size={22} color="#ff385c" />
        </div>
        <Image
          src={image || "/images/product.png"}
          alt={name || "Product Image"}
          width={240}
          height={210}
          className="product-img w-full h-[210px] object-contain rounded-xl"
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between gap-2">
        <h3 className="product-title font-semibold text-base line-clamp-3">
          <Link href={`/${locale}/products/${id}`}>{name}</Link>
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-third line-through text-base leading-[100%]">
              {/* You can show old price here if available */}
            </span>
            <strong className="text-[#3AB57C] font-bold text-[21px] leading-[100%]">
              {Number(price).toLocaleString()} so’m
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
