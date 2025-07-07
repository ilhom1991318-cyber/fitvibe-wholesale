"use client";
import Image from "next/image";
import React from "react";
import { GoHeart } from "react-icons/go";
import ShoppingBag from "@/assets/icons/ShoppingBag";
import Avatar from "@/assets/icons/avatar";
import { useTranslations } from "next-intl";
import { useUser } from "@/context/user-context";
import { Link } from "@/i18n/navigation";
import {useSystem} from "@/context/system-context";
import HeaderSearch from "./header-search";

const HeaderBody = () => {
  const t = useTranslations("header");
  const { user } = useUser();
  const { system } = useSystem();
  const cartProducts = system.cart.length;

  return (
    <div className="h-[80px] bg-white">
      <div className="container h-full flex items-center">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/icons/Logo.svg"
            alt="Fitvibe Logo"
            width={130}
            height={36}
            className="block"
          />
        </Link>

        {/* Navigation - Desktop */}
        <nav className="ml-[63px] hidden md:flex items-center space-x-10 text-third font-semibold">
          <Link href="/">{t("Home")}</Link>
          <Link href="/pages/about-pages">{t("About")}</Link>
          <Link href="/pages/contact-pages">{t("Contact")}</Link>
        </nav>

        {/* Search Bar */}
        <HeaderSearch/>

        {/* Action Icons */}
        <div className="ml-9.5 flex items-center space-x-[15px]">
          <Link href={user ? '/profile/wishlist' : '/auth'}>
            <button className="w-[50px] h-[49px] flex items-center justify-center md:flex p-2 bg-[#efefef] rounded-full cursor-pointer">
              <GoHeart size={20} color="#000000" />
            </button>
          </Link>
          <Link href={user ? '/shopping-cart' : '/auth'}>
            <button className="w-[50px] h-[49px] relative flex items-center justify-center md:flex p-2 bg-[#efefef] rounded-full cursor-pointer">
              <ShoppingBag />
              {cartProducts > 0 && (
                  <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {cartProducts}
                  </span>
              )}
            </button>
          </Link>
          {user && (
            <Link
              href={"/profile"}
              className="w-[50px] h-[49px] flex items-center justify-center md:flex p-2 bg-[#db4444] rounded-full cursor-pointer"
            >
              <Avatar />
            </Link>
          )}
          {!user && (
            <Link href={'/auth'} className="h-[49px] pl-4 pr-5 py-3 rounded-[27px] md:flex items-center gap-2.5 transition-colors font-medium text-[21px] leading-[23px] border border-[#1417214d] cursor-pointer">
              <Avatar size={16} color="#141721" />
              <span>{t("Sign in")}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeaderBody;
