"use client";
import { useUser } from "@/context/user-context";
import { Link, usePathname } from "@/i18n/navigation";
import { House, ShoppingCart, User } from "lucide-react";
import { RiMenuSearchLine } from "react-icons/ri";
import { useTranslations } from "next-intl";
import React from "react";
import { useSystem } from "@/context/system-context";
import { useNotificationCount } from "@/hooks/useNotificationCount";
import get from "lodash/get";

const FooterMobile = () => {

  const t = useTranslations();
  const pathname = usePathname();
  const { user } = useUser();
  const { system, setSelectedShop } = useSystem();
  const { unreadCount } = useNotificationCount();

  const cartProducts = system?.cart?.length || 0;

  if (pathname === "/auth") return null;

  const selectedShop = get(system, 'selectedShop');

  const handleHomeClick = () => {
    setSelectedShop(null);
  };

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
          onClick={handleHomeClick}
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
          className={`relative flex flex-col items-center ${pathname.startsWith("/shopping-cart") ? "text-[#ff385c]" : ""
            }`}
        >
          <ShoppingCart size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Cart")}</span>
          {cartProducts > 0 && (
            <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
              {cartProducts}
            </span>
          )}
        </Link>

        {/* Profile Link */}
        <Link
          href={"/shops"}
          className={`relative flex flex-col items-center`}
        >
          {selectedShop ? (
              <>
                <img className='mb-[3px] max-w-[25px] h-[20px]' src={get(selectedShop, 'file.thumbnails.small.src')} alt=""/>
                <span className="text-xs">{selectedShop.name}</span>
              </>
          ) : (
              <>
                <img className='mb-[3px] max-w-[25px] h-[20px]' src="/icons/short-logo.svg" alt=""/>
                <span className="text-xs">Fitvibe</span>
              </>
          )}
        </Link>


        <Link
          href={user ? "/profile-mobile" : "/auth"}
          className={`relative flex flex-col items-center ${pathname.startsWith(user ? "/profile-mobile" : "/auth")
              ? "text-[#ff385c]"
              : ""
            }`}
        >
          <User size={20} className="mb-[3px]" />
          <span className="text-xs">{t("Profile")}</span>
          {user && unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>
      </div>
    </footer>
  );
};

export default FooterMobile;
