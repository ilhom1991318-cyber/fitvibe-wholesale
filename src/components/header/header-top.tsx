import React from "react";
import Link from "next/link";
import { FaInstagram, FaTelegram } from "react-icons/fa";
import { useTranslations } from "next-intl";

const HeaderTop = () => {
  const t = useTranslations("header");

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
