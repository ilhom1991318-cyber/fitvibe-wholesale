import type React from "react";
import Link from "next/link";
import Capsule from "@/assets/icons/capsule";
import Dumbbell from "@/assets/icons/dumbbell";
import Leaf from "@/assets/icons/leaf";
import Mask from "@/assets/icons/mask";
import Grocery from "@/assets/icons/grocery";
import Home from "@/assets/icons/home";
import Baby from "@/assets/icons/baby";
import Pet from "@/assets/icons/pet";
import {useTranslations} from "next-intl";

interface CategoryItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  href: string;
}

const ShopByCategory = () => {
  const t = useTranslations("");
  const categories: CategoryItem[] = [
    {
      id: "supplements",
      name: "Supplements",
      href: "/category/supplements",
      icon: <Capsule />,
    },
    {
      id: "sports",
      name: "Sports",
      href: "/category/sports",
      icon: <Dumbbell />,
    },
    {
      id: "personal-care",
      name: "Personal care",
      href: "/category/personal-care",
      icon: <Leaf />,
    },
    {
      id: "beauty",
      name: "Beauty",
      href: "/category/beauty",
      icon: <Mask />,
    },
    {
      id: "grocery",
      name: "Grocery",
      href: "/category/grocery",
      icon: <Grocery />,
    },
    {
      id: "home",
      name: "Home",
      href: "/category/home",
      icon: <Home />,
    },
    {
      id: "baby",
      name: "Baby",
      href: "/category/baby",
      icon: <Baby />,
    },
    {
      id: "pet",
      name: "Pet",
      href: "/category/pet",
      icon: <Pet />,
    },
  ];
  return (
    <section className="py-[80px] bg-[#f7f8f7]">
      <div className="container">
        <h2 className="mb-7.5 text-[32px] leading-[1] font-bold">
          {t("Shop by category")}
        </h2>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-6 md:gap-8 grid-rows-[177px] max-[1400px]:grid-rows-[140px]">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="flex flex-col items-center justify-center group bg-[#fffffff7] rounded-[18px]"
            >
              <div className="[&_path]:fill-primary [&_svg]:size-13.5 mb-2 transition-transform duration-200 group-hover:scale-110">
                {category.icon}
              </div>
              <span className="text-primary text-sm md:text-base font-medium text-center">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
