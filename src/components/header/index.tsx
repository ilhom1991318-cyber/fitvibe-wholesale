"use client";
import React from "react";
import HeaderBody from "./header-body";
import HeaderNavigation from "./header-navigation";
import { usePathname } from "@/i18n/navigation";

const Header = () => {
  const pathname = usePathname();

  if (pathname === "/auth") return null;
  return (
    <header className="sticky top-0 w-full z-50 max-[1100px]:hidden">
      <HeaderBody />
      <HeaderNavigation />
    </header>
  );
};

export default Header;
