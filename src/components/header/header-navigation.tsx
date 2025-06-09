import React from "react";
import Capsule from "@/assets/icons/capsule";
import Dumbbell from "@/assets/icons/dumbbell";
import Leaf from "@/assets/icons/leaf";
import Mask from "@/assets/icons/mask";
import Grocery from "@/assets/icons/grocery";
import Home from "@/assets/icons/home";
import Baby from "@/assets/icons/baby";
import Pet from "@/assets/icons/pet";
import Link from "next/link";

const HeaderNavigation = () => {
  return (
    <div className="h-[74px] bg-primary">
      <div className="container h-full">
        <div className="max-w-[1369px] h-full flex items-center justify-between">
          <select
            name="categories"
            id="categories"
            defaultValue={"all"}
            className="w-[194px] h-[49px] bg-[#FFFFFF33] text-white rounded-[29px] text-center text-[21px] leading-[100%]"
          >
            <option value="all" disabled>
              All categories
            </option>
          </select>

          <ul className="flex items-center gap-2.5">
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Capsule />
              <span className="font-medium text-base text-secondary">
                Supplements
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Dumbbell />
              <span className="font-medium text-base text-secondary">
                Sport
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Leaf />
              <span className="font-medium text-base text-secondary">
                Personal care
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Mask />
              <span className="font-medium text-base text-secondary">
                Beauty
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Grocery />
              <span className="font-medium text-base text-secondary">
                Grocery
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Home />
              <span className="font-medium text-base text-secondary">Home</span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Baby />
              <span className="font-medium text-base text-secondary">Baby</span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Pet />
              <span className="font-medium text-base text-secondary">Pet</span>
            </li>
          </ul>

          <span className="w-0.5 h-6.5 bg-[#ffffff80]" />

          <Link
            href="/brands"
            className="font-bold text-secondary leading-[100%]"
          >
            Brands
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
