"use client";
import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getSingleProduct } from "@/lib/api/getProducts";
import { Product } from "@/types/products";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { useParams } from "next/navigation";
import ProductTop from "./ProductTop";
import { get } from "lodash";
import ProductTopSkeleton from "@/app/[locale]/products/detail/[slug]/ProductTop.skeleton";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import CategoryBreadcrumbs from "./CategoryBreadcrumbs";
import ProductTopMobileSkeleton from "./ProductTopMobile.skeleton";
import ProductTopMobile from "./ProductTopMobile";
import FooterMobile from "@/components/footer/footer-mobile";
import { useRouter } from "@/i18n/navigation";
import SimilarProductsSlider from "@/app/[locale]/products/detail/[slug]/SimilarProductsSlider";

export default function ProductDetail() {
  const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
  const t = useTranslations("");
  const locale = useLocale();
  const router = useRouter();

  const [productData, setProductData] = useState<Product | null>(null);
  const [loading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);
    getSingleProduct(params.slug, params.locale)
      .then((res) => {
        setProductData(res);
      })
      .catch((error) => {
        console.error("Error fetching product data:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const brand = get(productData, "brand");
  const categories = get(productData, "categories", []);
  return (
    <>
      <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
        <ArrowLeft size={24} color="white" onClick={() => router.back()} />
        <h2 className="text-base font-bold text-white">Product overview</h2>
      </div>
      <section className="py-6">
        <div className="container">
          <div className="mb-5">
            {brand && (
              <div className="mb-2.5 flex items-center gap-[5px]">
                <p className="text-base font-medium text-[#888888] max-md:text-sm">
                  {t("Brands A-Z")}
                </p>
                <ChevronRight size={16} className="text-[#888]" />
                <Link
                  href={`/products?filter[brand_ids]=${brand.id}`}
                  className="text-base font-medium text-[#888888] max-md:text-sm"
                >
                  {get(brand, `name_${locale}`)}
                </Link>
              </div>
            )}

            {categories.map((category) => {
              return (
                <CategoryBreadcrumbs
                  key={category.id}
                  category={category}
                  locale={locale}
                />
              );
            })}
          </div>

          {loading ? (
            <>
              <ProductTopSkeleton />
              <ProductTopMobileSkeleton />
            </>
          ) : (
            <>
              <ProductTop productData={productData} />
              <ProductTopMobile productData={productData} />
            </>
          )}

          <div className="max-md:hidden mb-7.5">
            <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger className="mb-5 py-4 px-[19px] bg-[#F7F8F7] items-center">
                  {t("Products Overview")}
                </AccordionTrigger>
                <AccordionContent className="p-[30px] border border-[#DCDCDC] rounded-[10px]">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-7">
                      <div className="editor-content">
                        {get(productData, "translate.description") && (
                          <>
                            <h3>Описание</h3>
                            <div
                              className=""
                              dangerouslySetInnerHTML={{
                                __html: get(
                                  productData,
                                  "translate.description",
                                  "There is no description"
                                ),
                              }}
                            ></div>
                          </>
                        )}
                        {get(
                          productData,
                          "translate.recommendations_for_use"
                        ) && (
                            <>
                              <h3>Рекомендации по применению</h3>
                              <div
                                className=""
                                dangerouslySetInnerHTML={{
                                  __html: get(
                                    productData,
                                    "translate.recommendations_for_use",
                                    "There is no description"
                                  ),
                                }}
                              ></div>
                            </>
                          )}
                        {get(productData, "translate.ingredients") && (
                          <>
                            <h3>Ингредиенты</h3>
                            <div
                              className=""
                              dangerouslySetInnerHTML={{
                                __html: get(
                                  productData,
                                  "translate.ingredients",
                                  "There is no description"
                                ),
                              }}
                            ></div>
                          </>
                        )}
                        {get(productData, "translate.warnings") && (
                          <>
                            <h3>Предупреждения</h3>
                            <div
                              className=""
                              dangerouslySetInnerHTML={{
                                __html: get(
                                  productData,
                                  "translate.warnings",
                                  "There is no description"
                                ),
                              }}
                            ></div>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="col-span-5">
                      <div className="">
                        {get(productData, "translate.supplement_facts") && (
                          <div
                            className="editor-content-supplement-table"
                            dangerouslySetInnerHTML={{
                              __html: get(
                                productData,
                                "translate.supplement_facts",
                                "There is no description"
                              ),
                            }}
                          ></div>
                        )}
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="min-md:hidden">
            <h2 className="mb-5 text-[21px] font-semibold">
              {t("Products Overview")}
            </h2>
            <div className="editor-content">
              {get(productData, "translate.description") && (
                <>
                  <h3>Описание</h3>
                  <div
                    className=""
                    dangerouslySetInnerHTML={{
                      __html: get(
                        productData,
                        "translate.description",
                        "There is no description"
                      ),
                    }}
                  ></div>
                </>
              )}
              {get(productData, "translate.recommendations_for_use") && (
                <>
                  <h3>Рекомендации по применению</h3>
                  <div
                    className=""
                    dangerouslySetInnerHTML={{
                      __html: get(
                        productData,
                        "translate.recommendations_for_use",
                        "There is no description"
                      ),
                    }}
                  ></div>
                </>
              )}
              {get(productData, "translate.ingredients") && (
                <>
                  <h3>Ингредиенты</h3>
                  <div
                    className=""
                    dangerouslySetInnerHTML={{
                      __html: get(
                        productData,
                        "translate.ingredients",
                        "There is no description"
                      ),
                    }}
                  ></div>
                </>
              )}
              {get(productData, "translate.warnings") && (
                <>
                  <h3>Предупреждения</h3>
                  <div
                    className=""
                    dangerouslySetInnerHTML={{
                      __html: get(
                        productData,
                        "translate.warnings",
                        "There is no description"
                      ),
                    }}
                  ></div>
                </>
              )}
            </div>

            <div className="">
              {get(productData, "translate.supplement_facts") && (
                <div
                  className="editor-content-supplement-table"
                  dangerouslySetInnerHTML={{
                    __html: get(
                      productData,
                      "translate.supplement_facts",
                      "There is no description"
                    ),
                  }}
                ></div>
              )}
            </div>
          </div>

          {/*<div className="mt-12 mb-7.5 border-t border-[#e0e0e0] pt-8">*/}
          {/*  <h2 className="text-xl font-bold text-[#1a1a1a] mb-6">*/}
          {/*    Customer reviews*/}
          {/*  </h2>*/}

          {/*  <div className="flex gap-8 items-start">*/}
          {/*    /!* Rating Summary *!/*/}
          {/*    <div className="max-w-[365px] p-5 w-full shrink-0 border border-[#DCDCDC] rounded-[10px]">*/}
          {/*      <div className="flex items-center gap-3 mb-6">*/}
          {/*        <span className="text-3xl font-bold text-[#1a1a1a]">4.7</span>*/}
          {/*        <span className="text-[#7d7d7d] text-sm">(106)</span>*/}
          {/*        <div className="flex">*/}
          {/*          {[1, 2, 3, 4, 5].map((star) => (*/}
          {/*            <svg*/}
          {/*              key={star}*/}
          {/*              className="w-5 h-5 text-[#ff9017]"*/}
          {/*              fill="currentColor"*/}
          {/*              viewBox="0 0 20 20"*/}
          {/*            >*/}
          {/*              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />*/}
          {/*            </svg>*/}
          {/*          ))}*/}
          {/*        </div>*/}
          {/*      </div>*/}

          {/*      /!* Rating Breakdown *!/*/}
          {/*      <div className="space-y-2">*/}
          {/*        <div className="flex items-center gap-3">*/}
          {/*          <span className="text-sm text-[#1a1a1a] w-12">5 stars</span>*/}
          {/*          <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">*/}
          {/*            <div className="bg-[#ff4d6d] h-full w-[85%]"></div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*        <div className="flex items-center gap-3">*/}
          {/*          <span className="text-sm text-[#1a1a1a] w-12">4 stars</span>*/}
          {/*          <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">*/}
          {/*            <div className="bg-[#ff4d6d] h-full w-[10%]"></div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*        <div className="flex items-center gap-3">*/}
          {/*          <span className="text-sm text-[#1a1a1a] w-12">3 stars</span>*/}
          {/*          <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">*/}
          {/*            <div className="bg-[#ff4d6d] h-full w-[3%]"></div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*        <div className="flex items-center gap-3">*/}
          {/*          <span className="text-sm text-[#1a1a1a] w-12">2 stars</span>*/}
          {/*          <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">*/}
          {/*            <div className="bg-[#ff4d6d] h-full w-[1%]"></div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*        <div className="flex items-center gap-3">*/}
          {/*          <span className="text-sm text-[#1a1a1a] w-12">1 star</span>*/}
          {/*          <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">*/}
          {/*            <div className="bg-[#ff4d6d] h-full w-[1%]"></div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*      </div>*/}
          {/*    </div>*/}

          {/*    /!* Individual Reviews *!/*/}
          {/*    <div className="space-y-6 grow">*/}
          {/*      /!* Review 1 *!/*/}
          {/*      <div className="border border-[#e0e0e0] rounded-lg p-4">*/}
          {/*        <div className="flex items-center gap-3 mb-3">*/}
          {/*          <div className="w-8 h-8 rounded-full bg-[#ff4d6d] flex items-center justify-center text-white font-bold text-sm">*/}
          {/*            F*/}
          {/*          </div>*/}
          {/*          <span className="text-[#1a1a1a] font-medium">*/}
          {/*            FitVibe customer*/}
          {/*          </span>*/}
          {/*        </div>*/}
          {/*        <div className="flex mb-3">*/}
          {/*          {[1, 2, 3, 4, 5].map((star) => (*/}
          {/*            <svg*/}
          {/*              key={star}*/}
          {/*              className="w-4 h-4 text-[#ff9017]"*/}
          {/*              fill="currentColor"*/}
          {/*              viewBox="0 0 20 20"*/}
          {/*            >*/}
          {/*              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />*/}
          {/*            </svg>*/}
          {/*          ))}*/}
          {/*        </div>*/}
          {/*        <p className="text-sm text-[#1a1a1a]">*/}
          {/*          I`ve recently started using FitVibe for all my nutrition*/}
          {/*          supplement needs, and overall, it`s been a very positive*/}
          {/*          experience.*/}
          {/*        </p>*/}
          {/*      </div>*/}

          {/*      /!* Review 2 *!/*/}
          {/*      <div className="border border-[#e0e0e0] rounded-lg p-4">*/}
          {/*        <div className="flex items-center gap-3 mb-3">*/}
          {/*          <div className="w-8 h-8 rounded-full bg-[#00b050] flex items-center justify-center text-white font-bold text-sm">*/}
          {/*            F*/}
          {/*          </div>*/}
          {/*          <span className="text-[#1a1a1a] font-medium">*/}
          {/*            FitVibe customer*/}
          {/*          </span>*/}
          {/*        </div>*/}
          {/*        <div className="flex mb-3">*/}
          {/*          {[1, 2, 3, 4, 5].map((star) => (*/}
          {/*            <svg*/}
          {/*              key={star}*/}
          {/*              className="w-4 h-4 text-[#ff9017]"*/}
          {/*              fill="currentColor"*/}
          {/*              viewBox="0 0 20 20"*/}
          {/*            >*/}
          {/*              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />*/}
          {/*            </svg>*/}
          {/*          ))}*/}
          {/*        </div>*/}
          {/*        <p className="text-sm text-[#1a1a1a]">*/}
          {/*          I`ve recently started using FitVibe for all my nutrition*/}
          {/*          supplement needs, and overall, it`s been a very positive*/}
          {/*          experience.*/}
          {/*        </p>*/}
          {/*      </div>*/}

          {/*      /!* Review 3 *!/*/}
          {/*      <div className="border border-[#e0e0e0] rounded-lg p-4">*/}
          {/*        <div className="flex items-center gap-3 mb-3">*/}
          {/*          <div className="w-8 h-8 rounded-full bg-[#8b5cf6] flex items-center justify-center text-white font-bold text-sm">*/}
          {/*            F*/}
          {/*          </div>*/}
          {/*          <span className="text-[#1a1a1a] font-medium">*/}
          {/*            FitVibe customer*/}
          {/*          </span>*/}
          {/*        </div>*/}
          {/*        <div className="flex mb-3">*/}
          {/*          {[1, 2, 3, 4, 5].map((star) => (*/}
          {/*            <svg*/}
          {/*              key={star}*/}
          {/*              className="w-4 h-4 text-[#ff9017]"*/}
          {/*              fill="currentColor"*/}
          {/*              viewBox="0 0 20 20"*/}
          {/*            >*/}
          {/*              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />*/}
          {/*            </svg>*/}
          {/*          ))}*/}
          {/*        </div>*/}
          {/*        <p className="text-sm text-[#1a1a1a]">*/}
          {/*          I`ve recently started using FitVibe for all my nutrition*/}
          {/*          supplement needs, and overall, it`s been a very positive*/}
          {/*          experience.*/}
          {/*        </p>*/}
          {/*      </div>*/}

          {/*      /!* See All Reviews Button *!/*/}
          {/*      <div className="flex justify-center pt-4">*/}
          {/*        <button className="text-sm text-[#7d7d7d] border border-[#e0e0e0] rounded-full px-6 py-2 hover:bg-[#f5f5f5] transition-colors">*/}
          {/*          See all 106 reviews*/}
          {/*        </button>*/}
          {/*      </div>*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</div>*/}

           <SimilarProductsSlider {...{productData}}/>
        </div>
        <FooterMobile />
      </section>
    </>
  );
}
