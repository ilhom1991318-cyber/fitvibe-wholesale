import React from "react";
// import {
//   HoverCard,
//   HoverCardContent,
//   HoverCardTrigger,
// } from "../ui/hover-card";
import { getTranslations } from "next-intl/server";
import { getCategories } from "@/lib/api/getCategories";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { get } from "lodash";
import { Link } from "@/i18n/navigation";

const HeaderNavigation = async () => {
  const t = await getTranslations("header");
  const categories = await getCategories({
    include: "file",
    extra: { root: 1 },
  });
  const locale = await getLocale();

  return (
    <div className="h-[74px] bg-primary">
      <div className="container h-full">
        <div className="max-w-[1369px] h-full flex items-center justify-between">
          <ul className="flex items-center gap-2.5">
            <li className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors">
              <Link href="/products">
                <span className="font-medium text-base text-secondary">
                  {t("All categories")}
                </span>
              </Link>
            </li>
            {categories.data?.map((ct) => {
              return (
                // <HoverCard key={ct.id}>
                //   <HoverCardTrigger href={`/products/${ct.slug}`}>
                <li key={ct.id}>
                  <Link
                    href={`/products/${ct.slug}`}
                    className="h-[49px] p-[15px] flex items-center gap-2 cursor-pointer rounded-[60px] hover:bg-[#ffffff33] transition-colors"
                  >
                    {ct.file && (
                      <Image
                        src={ct.file.thumbnails.icon.src}
                        alt={ct.name_ru}
                        width={18}
                        height={18}
                      />
                    )}
                    <span className="font-medium text-base text-secondary">
                      {get(ct, `name_${locale}`, ct.name_ru)}
                    </span>
                  </Link>
                </li>
                //   </HoverCardTrigger>
                //   <HoverCardContent className="!w-full translate-y-2 z-100 bg-transparent shadow-none border-none p-0">
                //     <div className="w-screen">
                //       <div className="container">
                //         <div className="p-5 bg-white rounded-[18px] border border-[#e4e7e9] shadow-[0px_8px_40px_0px_#0000001F]">
                //           The React Framework – created and maintained by
                //           @vercel.
                //         </div>
                //       </div>
                //     </div>
                //   </HoverCardContent>
                // </HoverCard>
              );
            })}
          </ul>

          <span className="w-0.5 h-6.5 bg-[#ffffff80]" />

          <Link
            href="/brands"
            className="font-bold text-secondary leading-[100%]"
          >
            {t("Brands")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderNavigation;
