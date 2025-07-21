// "use client";
// import Image from "next/image";
// import React from "react";
// import { GoHeart } from "react-icons/go";
// import ShoppingBag from "@/assets/icons/ShoppingBag";
// import Avatar from "@/assets/icons/avatar";
// import { useTranslations } from "next-intl";
// import { useUser } from "@/context/user-context";
// import { Link, useRouter } from "@/i18n/navigation";
// import { useSystem } from "@/context/system-context";
// import HeaderSearch from "./header-search";
// import { cn } from "@/lib/utils";

// const HeaderBody = () => {
//   const t = useTranslations("header");
//   const router = useRouter()
//   const { user } = useUser();
//   const { system } = useSystem();
//   const cartProducts = system.cart.length;
//   const favorites = system.favorites.length;

//   return (
//     <div className="h-[80px] bg-white max-[1100px]:bg-primary max-md:h-[74px]">
//       <div className="container h-full flex items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
//         {/* Logo */}
//         <Link href="/" className="max-[1100px]:hidden">
//           <Image
//             src="/icons/Logo.svg"
//             alt="Fitvibe Logo"
//             width={130}
//             height={36}
//             className="block"
//           />
//         </Link>

//         {/* Navigation - Desktop */}
//         <nav className="ml-[63px] hidden min-[1100px]:flex items-center space-x-10 text-third font-semibold">
//           <Link href="/">{t("Home")}</Link>
//           <Link href="/pages/about-pages">{t("About")}</Link>
//           <Link href="/pages/contact-pages">{t("Contact")}</Link>
//         </nav>

//         {/* Search Bar */}
//         <HeaderSearch />

//         {/* Action Icons */}
//         <div className="ml-9.5 flex items-center space-x-[15px] max-[1100px]:ml-[15px]">
//           <div
//             // href={user ? "/profile/wishlist" : "/auth"}
//             className="max-[1100px]:mr-0"
//             onClick={(e) => {
//               if (!user) {
//                 e.preventDefault();
//                 router.push("/auth");
//               } else {
//                 router.push("/profile/wishlist");
//               }
//             }}
//           >
//             <button
//               className={cn(
//                 "w-[50px] h-[49px] max-[1100px]:size-[24px] flex items-center justify-center md:flex p-2 max-[1100px]:p-0 bg-[#efefef] rounded-full cursor-pointer",
//                 "max-[1100px]:bg-transparent relative"
//               )}
//             >
//               {favorites > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
//                   {favorites}
//                 </span>
//               )}
//               <GoHeart
//                 size={20}
//                 color="#000000"
//                 className="max-[1100px]:hidden"
//               />
//               <GoHeart
//                 size={24}
//                 color="#ffffff"
//                 className="min-[1100px]:hidden"
//               />
//             </button>
//           </div>
//           <Link
//             href={user ? "/shopping-cart" : "/auth"}
//             className="max-[1100px]:hidden"
//           >
//             <span className="w-[50px] h-[49px] relative flex items-center justify-center md:flex p-2 bg-[#efefef] rounded-full cursor-pointer">
//               <ShoppingBag />
//               {cartProducts > 0 ? (
//                 <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
//                   {cartProducts}
//                 </span>
//               ) : null}
//             </span>
//           </Link>
//           {user && (
//             <Link
//               href={"/profile"}
//               className="w-[50px] h-[49px] flex items-center justify-center md:flex p-2 bg-[#db4444] rounded-full cursor-pointer max-[1100px]:hidden"
//             >
//               <Avatar />
//             </Link>
//           )}
//           {!user && (
//             <Link
//               href={"/auth"}
//               className="h-[49px] pl-4 pr-5 py-3 rounded-[27px] flex items-center gap-2.5 transition-colors font-medium text-[21px] leading-[23px] border border-[#1417214d] cursor-pointer max-[1100px]:hidden"
//             >
//               <Avatar size={16} color="#141721" />
//               <span>{t("Sign in")}</span>
//             </Link>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeaderBody;
// "use client";
// import Image from "next/image";
// import React from "react";
// import { GoHeart } from "react-icons/go";
// import ShoppingBag from "@/assets/icons/ShoppingBag";
// import Avatar from "@/assets/icons/avatar";
// import { useTranslations } from "next-intl";
// import { useUser } from "@/context/user-context";
// import { Link, useRouter } from "@/i18n/navigation";
// import { useSystem } from "@/context/system-context";
// import HeaderSearch from "./header-search";
// import { cn } from "@/lib/utils";

// const HeaderBody = () => {
//   const t = useTranslations("header");
//   const router = useRouter();
//   const { user } = useUser();
//   const { system } = useSystem();
//   const cartProducts = system.cart.length;
//   const favorites = system.favorites.length || 0;

//   return (
//     <div className="h-[80px] bg-white max-[1100px]:bg-primary max-md:h-[74px]">
//       <div className="container h-full flex items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
//         {/* Logo */}
//         <Link href="/" className="max-[1100px]:hidden">
//           <Image
//             src="/icons/Logo.svg"
//             alt="Fitvibe Logo"
//             width={130}
//             height={36}
//             className="block"
//           />
//         </Link>

//         {/* Navigation - Desktop */}
//         <nav className="ml-[63px] hidden min-[1100px]:flex items-center space-x-10 text-third font-semibold">
//           <Link href="/">{t("Home")}</Link>
//           <Link href="/pages/about-pages">{t("About")}</Link>
//           <Link href="/pages/contact-pages">{t("Contact")}</Link>
//         </nav>

//         {/* Search Bar */}
//         <HeaderSearch />

//         {/* Action Icons */}
//         <div className="ml-9.5 flex items-center space-x-[15px] max-[1100px]:ml-[15px]">
//           <div
//             className="max-[1100px]:mr-0"
//             onClick={(e) => {
//               if (!user) {
//                 e.preventDefault();
//                 router.push("/auth");
//               } else {
//                 router.push("/profile/wishlist");
//               }
//             }}
//           >
//             <button
//               className={cn(
//                 "w-[50px] h-[49px] max-[1100px]:size-[24px] flex items-center justify-center md:flex p-2 max-[1100px]:p-0 bg-[#efefef] rounded-full cursor-pointer",
//                 "max-[1100px]:bg-transparent relative"
//               )}
//             >
//               <GoHeart
//                 size={20} // Base size
//                 color="#000000" // Base color
//                 className={cn(
//                   "max-[1100px]:text-white", // Change color on mobile
//                   "max-[1100px]:scale-[1.2]" // Approximate size:24 by scaling (24/20 = 1.2)
//                 )}
//               />
//               {favorites > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
//                   {favorites}
//                 </span>
//               )}

//             </button>
//           </div>
//           <Link
//             href={user ? "/shopping-cart" : "/auth"}
//             className="max-[1100px]:hidden"
//           >
//             <span className="w-[50px] h-[49px] relative flex items-center justify-center md:flex p-2 bg-[#efefef] rounded-full cursor-pointer">
//               <ShoppingBag />
//               {cartProducts > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
//                   {cartProducts}
//                 </span>
//               )}
//             </span>
//           </Link>
//           {user && (
//             <Link
//               href={"/profile"}
//               className="w-[50px] h-[49px] flex items-center justify-center md:flex p-2 bg-[#db4444] rounded-full cursor-pointer max-[1100px]:hidden"
//             >
//               <Avatar />
//             </Link>
//           )}
//           {!user && (
//             <Link
//               href={"/auth"}
//               className="h-[49px] pl-4 pr-5 py-3 rounded-[27px] flex items-center gap-2.5 transition-colors font-medium text-[21px] leading-[23px] border border-[#1417214d] cursor-pointer max-[1100px]:hidden"
//             >
//               <Avatar size={16} color="#141721" />
//               <span>{t("Sign in")}</span>
//             </Link>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeaderBody;

"use client";
import Image from "next/image";
import React from "react";
import { GoHeart } from "react-icons/go";
import ShoppingBag from "@/assets/icons/ShoppingBag";
import Avatar from "@/assets/icons/avatar";
import { useTranslations } from "next-intl";
import { useUser } from "@/context/user-context";
import { Link, useRouter } from "@/i18n/navigation";
import { useSystem } from "@/context/system-context";
import HeaderSearch from "./header-search";
import { cn } from "@/lib/utils";

const HeaderBody = () => {
  const t = useTranslations("header");
  const router = useRouter();
  const { user } = useUser();
  const { system } = useSystem();

  // Ensure consistent default values
  const cartProducts = system?.cart?.length || 0;
  const favorites = system?.favorites?.length || 0;

  // Use client-side mount check to wait for async data
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Render nothing or a fallback until mounted and data is ready
  if (!isMounted) {
    return (
      <div className="h-[80px] bg-white max-[1100px]:bg-primary max-md:h-[74px]">
        <div className="container h-full flex items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
          {/* Logo */}
          <Link href="/" className="max-[1100px]:hidden">
            <Image
              src="/icons/Logo.svg"
              alt="Fitvibe Logo"
              width={130}
              height={36}
              className="block"
            />
          </Link>

          {/* Navigation - Desktop */}
          <nav className="ml-[63px] hidden min-[1100px]:flex items-center space-x-10 text-third font-semibold">
            <Link href="/">{t("Home")}</Link>
            <Link href="/pages/about-pages">{t("About")}</Link>
            <Link href="/pages/contact-pages">{t("Contact")}</Link>
          </nav>

          {/* Search Bar */}
          <HeaderSearch />

          {/* Placeholder for Action Icons */}
          <div className="ml-9.5 flex items-center space-x-[15px] max-[1100px]:ml-[15px]">
            {/* Placeholder button to maintain layout */}
            <div className="max-[1100px]:mr-0">
              <button
                className={cn(
                  "w-[50px] h-[49px] max-[1100px]:size-[24px] flex items-center justify-center md:flex p-2 max-[1100px]:p-0 bg-[#efefef] rounded-full cursor-pointer",
                  "max-[1100px]:bg-transparent relative"
                )}
              >
                <GoHeart
                  size={20}
                  className={cn(
                    "text-black",
                    "max-[1100px]:text-white",
                    "max-[1100px]:scale-[1.2]"
                  )}
                />
              </button>
            </div>
            {/* Other icons as placeholders if needed */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[80px] bg-white max-[1100px]:bg-primary max-md:h-[74px]">
      <div className="container h-full flex items-center max-[1100px]:!pl-4 max-[1100px]:!pr-5.5">
        {/* Logo */}
        <Link href="/" className="max-[1100px]:hidden">
          <Image
            src="/icons/Logo.svg"
            alt="Fitvibe Logo"
            width={130}
            height={36}
            className="block"
          />
        </Link>

        {/* Navigation - Desktop */}
        <nav className="ml-[63px] hidden min-[1100px]:flex items-center space-x-10 text-third font-semibold">
          <Link href="/">{t("Home")}</Link>
          <Link href="/pages/about-pages">{t("About")}</Link>
          <Link href="/pages/contact-pages">{t("Contact")}</Link>
        </nav>

        {/* Search Bar */}
        <HeaderSearch />

        {/* Action Icons */}
        <div className="ml-9.5 flex items-center space-x-[15px] max-[1100px]:ml-[15px]">
          <div
            className="max-[1100px]:mr-0"
            onClick={(e) => {
              if (!user) {
                e.preventDefault();
                router.push("/auth");
              } else {
                router.push("/profile/wishlist");
              }
            }}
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
                className={cn(
                  "text-black",
                  "max-[1100px]:text-white",
                  "max-[1100px]:scale-[1.2]"
                )}
              />
            </button>
          </div>
          <Link
            href={user ? "/shopping-cart" : "/auth"}
            className="max-[1100px]:hidden"
          >
            <span className="w-[50px] h-[49px] relative flex items-center justify-center md:flex p-2 bg-[#efefef] rounded-full cursor-pointer">
              <ShoppingBag />
              {cartProducts > 0 && (
                <span className="absolute -top-1 -right-1 bg-third text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartProducts}
                </span>
              )}
            </span>
          </Link>
          {user && (
            <Link
              href={"/profile"}
              className="w-[50px] h-[49px] flex items-center justify-center md:flex p-2 bg-[#db4444] rounded-full cursor-pointer max-[1100px]:hidden"
            >
              <Avatar />
            </Link>
          )}
          {!user && (
            <Link
              href={"/auth"}
              className="h-[49px] pl-4 pr-5 py-3 rounded-[27px] flex items-center gap-2.5 transition-colors font-medium text-[21px] leading-[23px] border border-[#1417214d] cursor-pointer max-[1100px]:hidden"
            >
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