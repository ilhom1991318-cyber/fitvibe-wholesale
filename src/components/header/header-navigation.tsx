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
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useTranslations } from "next-intl";

const HeaderNavigation = () => {
  const t = useTranslations("header");
  return (
    <div className="h-[74px] bg-primary">
      <div className="container h-full">
        <div className="max-w-[1369px] h-full flex items-center justify-between">
          <div className="relative">
            <select
              name="categories"
              id="categories"
              defaultValue={"all"}
              className="h-[49px] pl-5 pr-[42px] appearance-none bg-[#FFFFFF33] text-white rounded-[29px] text-center text-[21px] leading-[100%]"
            >
              <option value="all" disabled>
                {t("All categories")}
              </option>
            </select>
            <MdKeyboardArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white size-6 rotate-90" />
          </div>

          <ul className="flex items-center gap-2.5">
            <HoverCard>
              <HoverCardTrigger>
                <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
                  <Capsule />
                  <span className="font-medium text-base text-secondary">
                    {t("Supplements")}
                  </span>
                </li>
              </HoverCardTrigger>
              <HoverCardContent className="!w-full translate-y-2 z-100 bg-transparent shadow-none border-none p-0">
                <div className="w-screen">
                  <div className="container">
                    <div className="p-5 bg-white rounded-[18px] border border-[#e4e7e9] shadow-[0px_8px_40px_0px_#0000001F]">
                      The React Framework – created and maintained by @vercel.
                    </div>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>

            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Dumbbell />
              <span className="font-medium text-base text-secondary">
                {t("Sport")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Leaf />
              <span className="font-medium text-base text-secondary">
                {t("Personal care")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Mask />
              <span className="font-medium text-base text-secondary">
                {t("Beauty")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Grocery />
              <span className="font-medium text-base text-secondary">
                {t("Grocery")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Home />
              <span className="font-medium text-base text-secondary">
                {t("Home")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Baby />
              <span className="font-medium text-base text-secondary">
                {t("Baby")}
              </span>
            </li>
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Pet />
              <span className="font-medium text-base text-secondary">
                {t("Pet")}
              </span>
            </li>
          </ul>

          <span className="w-0.5 h-6.5 bg-[#ffffff80]" />

          <Link
            href="/brands"
            className="font-bold text-secondary leading-[100%]"
          >
            {t("Brands")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
