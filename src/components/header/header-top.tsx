"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaInstagram, FaTelegram } from "react-icons/fa";
import { useTranslations } from "next-intl";
import ShareButton from "@/components/ShareButton";
import { useUser } from "@/context/user-context";
import { usePathname, useSearchParams } from "next/navigation";

const HeaderTop = () => {
  const t = useTranslations("header");
  const { user } = useUser();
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
    <div className="bg-[#f7f8f7] max-[1100px]:hidden">
      <div className="container h-11 flex justify-between items-center text-[#111] shadow-[inset_0px_-1px_0px_0px_rgba(255,255,255,0.16)]">
        <p className="opacity-50">
          {t("Welcome to FitVibe online ecommerce store")}
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center border-r border-[#11111180] pr-6 opacity-50">
            <span>{t("Follow us")}:</span>
            <ul className="flex items-center gap-3 ml-3">
              <li>
                <Link href="https://t.me/fitvibeuzzz" target={"_blank"}>
                  <FaTelegram />
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.instagram.com/fitvibe.uz/"
                  target={"_blank"}
                >
                  <FaInstagram />
                </Link>
              </li>
            </ul>
          </div>

          <div className="share-link">
            {user && (
              <ShareButton
                url={shareUrl}
                title="FitVibe - Витамины и добавки"
                description="Более 50 000 топовых товаров для здоровья и хорошего самочувствия"
                iconOnly={true}
                className="hover:bg-gray-200"
              />
            )}
          </div>

          {/*<div className="flex items-center gap-6 text-[14px] text-[#111]">*/}
          {/*  <select name="language" id="language">*/}
          {/*    <option value="en">Eng</option>*/}
          {/*    <option value="ru">Rus</option>*/}
          {/*    <option value="uz">Uz</option>*/}
          {/*  </select>*/}
          {/*  <select name="currency" id="currency">*/}
          {/*    <option value="usd">USD</option>*/}
          {/*    <option value="rubl">Rubl</option>*/}
          {/*    <option value="som">Som</option>*/}
          {/*  </select>*/}
          {/*</div>*/}
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
