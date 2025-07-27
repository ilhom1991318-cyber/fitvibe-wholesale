"use client";
import React from "react";
import HeaderSearch from "./header-search";
import { GoHeart } from "react-icons/go";
import { Link } from "@/i18n/navigation";
import { useUser } from "@/context/user-context";
import { useSystem } from "@/context/system-context";
import { cn } from "@/lib/utils";

const HeaderMobile = () => {
  const { user } = useUser();
  const { system } = useSystem();
  const favorites = system.favorites.length;
  return (
    <>
      <header className="h-[74px] bg-primary min-[1100px]:hidden fixed top-0 w-full z-10">
        <div className="container h-full flex gap-[15px] items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
          {/* Search Bar */}
          <HeaderSearch />

          <Link
              href={user ? "/profile/wishlist" : "/auth"}
              className="max-[1100px]:mr-0"
          >
            <button
                className={cn(
                    "w-[50px] h-[49px] max-[1100px]:size-[24px] flex items-center justify-center md:flex p-2 max-[1100px]:p-0 bg-[#efefef] rounded-full cursor-pointer",
                    "max-[1100px]:bg-transparent relative"
                )}
            >
              {favorites > 0 && (
                  <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {favorites}
              </span>
              )}
              <GoHeart
                  size={20}
                  color="#000000"
                  className="max-[1100px]:hidden"
              />
              <GoHeart
                  size={24}
                  color="#ffffff"
                  className="min-[1100px]:hidden"
              />
            </button>
          </Link>
        </div>
      </header>
      <div className='h-[74px] min-[1100px]:hidden'></div>
    </>
  );
};

export default HeaderMobile;
