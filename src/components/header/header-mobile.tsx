"use client";
import React, { useState, useEffect } from "react";
import HeaderSearch from "./header-search";
import { GoHeart } from "react-icons/go";
import { Link } from "@/i18n/navigation";
import { useUser } from "@/context/user-context";
import { useSystem } from "@/context/system-context";
import { cn } from "@/lib/utils";
import ShareButton from "@/components/ShareButton";
import { usePathname, useSearchParams } from "next/navigation";
import DownloadApp from "@/components/header/download-app";

const HeaderMobile = () => {
  const { user } = useUser();
  const { system } = useSystem();
  const favorites = system.favorites.length;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [shareUrl, setShareUrl] = useState("");

  // Share link yaratish va yangilash
  useEffect(() => {
    const updateShareUrl = () => {
      const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
      const currentPath = pathname;
      const currentSearch = searchParams.toString();

      // To'liq URL yaratish
      let fullUrl = `${baseUrl}${currentPath}`;
      if (currentSearch) {
        fullUrl += `?${currentSearch}`;
      }

      const referralCode = user?.referral_code;

      if (referralCode) {
        // URL da allaqachon parametrlar bo'lsa & bilan, yo'qsa ? bilan qo'shish
        const separator = fullUrl.includes('?') ? '&' : '?';
        setShareUrl(`${fullUrl}${separator}ref_code=${referralCode}`);
      } else {
        setShareUrl(fullUrl);
      }
    };

    updateShareUrl();
  }, [pathname, searchParams, user?.referral_code]);

  return (
    <>
      <DownloadApp/>
      <header className="h-[74px] bg-primary min-[1100px]:hidden sticky top-[0] w-full z-10">
        <div className="container h-full flex gap-[15px] items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
          {/* Search Bar */}
          <HeaderSearch />

          <Link
            href={user ? "/profile-mobile/wishlist" : "/auth"}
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

          {/* Share Button */}
          {user && (
            <ShareButton
              url={shareUrl}
              title="FitVibe - Витамины и добавки"
              description="Более 50 000 топовых товаров для здоровья и хорошего самочувствия"
              iconOnly={true}
              isMobile={true}
              iconColor="text-white"
              className="w-[50px] h-[49px] max-[1100px]:size-[24px] flex items-center justify-center md:flex p-2 max-[1100px]:p-0 hover:bg-gray-200 rounded-full cursor-pointer"
            />
          )}
        </div>
      </header>
      {/*<div className='h-[134px] min-[1100px]:hidden'></div>*/}
    </>
  );
};

export default HeaderMobile;
