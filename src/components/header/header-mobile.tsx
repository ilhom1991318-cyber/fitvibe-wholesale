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
import { useTranslations } from "next-intl";
import Image from "next/image";

const HeaderMobile = () => {
  const { user } = useUser();
  const { system } = useSystem();
  const favorites = system.favorites.length;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [shareUrl, setShareUrl] = useState("");
  const [deviceType, setDeviceType] = useState<'ios' | 'android' | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);
  const t = useTranslations();

  // Device type detection and app installation check
  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = /android/.test(userAgent);
    
    if (isIOS) {
      setDeviceType('ios');
    } else if (isAndroid) {
      setDeviceType('android');
    }

    // Check if app is installed
    checkAppInstallation();
  }, []);

  const checkAppInstallation = () => {
    // Try to open the app using custom URL scheme
    const appUrl = 'fitvibe://';
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = appUrl;
    
    document.body.appendChild(iframe);
    
    // Set timeout to detect if app opened
    const timeout = setTimeout(() => {
      document.body.removeChild(iframe);
      setIsAppInstalled(false);
    }, 2000);

    // If app is installed, it will open and this won't execute
    const handleBlur = () => {
      clearTimeout(timeout);
      document.body.removeChild(iframe);
      setIsAppInstalled(true);
      window.removeEventListener('blur', handleBlur);
    };

    window.addEventListener('blur', handleBlur);
  };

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

  const handleAppAction = () => {
    if (isAppInstalled) {
      // Open the app
      window.location.href = 'fitvibe://';
    } else {
      // Download the app
      if (deviceType === 'ios') {
        window.open('https://apps.apple.com/us/app/fitvibe-app/id6751524415', '_blank');
      } else if (deviceType === 'android') {
        window.open('https://play.google.com/store/apps/details?id=com.fitvibe', '_blank');
      }
    }
  };

  return (
    <>
      {deviceType && (
        <div className='download-mobile-app h-[60px] w-full bg-gradient-to-r from-primary to-primary/90 flex items-center justify-between px-4 min-[1100px]:hidden'>
          {/* Left side - App info */}
          <div className="flex items-center space-x-3">
            {/* App Icon */}
            <div className="w-10 min-w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-1.5">
                <Image
                  src="/icons/short-logo.svg"
                  alt="FitVibe Logo"
                  width={24}
                  height={18}
                  className="w-6 h-auto"
                />
              </div>
            </div>
            
            {/* App Text */}
            <div className="flex flex-col">
              <h3 className="text-white font-semibold text-sm leading-tight">
                {t('FitVibe: Vitamins & Supplements')}
              </h3>
              <p className="text-white/80 text-xs">
                {deviceType === 'ios' 
                  ? t('Open in FitVibe app') 
                  : t('Open in FitVibe app')
                }
              </p>
            </div>
          </div>

          {/* Right side - Download/Open button */}
          <button
            onClick={handleAppAction}
            className="bg-white text-primary px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm"
          >
            {isAppInstalled ? t('Open') : t('Download')}
          </button>
        </div>
      )}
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
