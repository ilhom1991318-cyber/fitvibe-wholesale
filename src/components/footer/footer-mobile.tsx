"use client";
import { useUser } from "@/context/user-context";
import { Link, usePathname } from "@/i18n/navigation";
import { House, ShoppingCart, User } from "lucide-react";
import { RiMenuSearchLine } from "react-icons/ri";
import { useTranslations } from "next-intl";
import React from "react";

const FooterMobile = () => {
  const t = useTranslations();
  const pathname = usePathname();
  const { user } = useUser();

  if (pathname === "/auth") return null;

  return (
    <footer
      className={
        "fixed bottom-0 left-0 right-0 z-10 w-full bg-white shadow-[0px_-10px_25px_0px_#00000014] border-t border-[#e6e6e6] min-[1100px]:hidden"
      }
    >
      <div className="flex justify-between pt-3 px-[28px] pb-3 text-[#888888]">
        {/* Home Link */}
        <Link
          href={"/"}
          className={`flex flex-col items-center ${pathname === "/" ? "text-[#ff385c]" : ""
            }`}
        >
          <House size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Home")}</span>
        </Link>

        {/* Categories Link */}
        <Link
          href={"/categories"}
          className={`flex flex-col items-center ${pathname.startsWith("/categories") ? "text-[#ff385c]" : ""
            }`}
        >
          <RiMenuSearchLine size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Categories")}</span>
        </Link>

        {/* Shopping Cart Link */}
        <Link
          href={"/shopping-cart"}
          className={`flex flex-col items-center ${pathname.startsWith("/shopping-cart") ? "text-[#ff385c]" : ""
            }`}
        >
          <ShoppingCart size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Cart")}</span>
        </Link>

        {/* Profile Link */}
        <Link
          href={user ? "/profile-mobile" : "/auth"}
          className={`flex flex-col items-center ${pathname.startsWith(user ? "/profile-mobile" : "/auth")
            ? "text-[#ff385c]"
            : ""
            }`}
        >
          <User size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Profile")}</span>
        </Link>
      </div>
    </footer>
  );
};

export default FooterMobile;
