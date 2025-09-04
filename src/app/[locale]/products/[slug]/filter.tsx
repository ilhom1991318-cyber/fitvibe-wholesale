"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BrandsFilter from "../components/brands";
import Price from "../components/price";
import Categories from "./categories";
import {useLocale, useTranslations} from "next-intl";

const Filter = ({setActiveCategory}) => {
  const t = useTranslations("");
  const locale = useLocale();

  return (
    <div className="w-[365px] h-[900px] px-7.5 shrink-0 sticky top-0 overflow-auto">
      <h3 className="mb-7.5 text-4xl font-semibold text-black">{t("Filters")}</h3>

      <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3']}>
        <AccordionItem value="item-1">
          <AccordionTrigger>{t("Categories")}</AccordionTrigger>
          <AccordionContent>
            <Categories {...{setActiveCategory}} locale={locale as "uz" | "ru" | "en"} />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>{t("Brands")}</AccordionTrigger>
          <AccordionContent className="pb-0">
            <BrandsFilter locale={locale as "uz" | "ru" | "en"}/>
          </AccordionContent>
        </AccordionItem>
        {/*<AccordionItem value="item-3">*/}
        {/*  <AccordionTrigger>{t("Price")}</AccordionTrigger>*/}
        {/*  <AccordionContent className="pt-5 pb-0">*/}
        {/*    <Price />*/}
        {/*  </AccordionContent>*/}
        {/*</AccordionItem>*/}
      </Accordion>
    </div>
  );
};

export default Filter;
