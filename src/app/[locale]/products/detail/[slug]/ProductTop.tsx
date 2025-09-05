"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import Image from "next/image";
import { ShoppingBag, Minus, Plus, BellPlus, CircleCheck } from "lucide-react";
import { Product } from "@/types/products";
import { get } from "lodash";
import Favorite from "@/app/[locale]/products/components/favorite";
import { useLocale, useTranslations } from "next-intl";
import axios from "axios";
import { useRouter } from "next/navigation";
import helpers from "@/helpers";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { getAll, getWithoutPagination } from "@/lib/api/api";
import { CartItem, useSystem } from "@/context/system-context";
import { useUser } from "@/context/user-context";
import ProductVariationItem from "@/app/[locale]/products/detail/[slug]/ProductVariationItem";
import { Gallery, Item } from "react-photoswipe-gallery";
import "photoswipe/style.css";
import { WaitingProduct } from "@/types/waiting-products";
import Recommended from "./recommended";
import ShareButton from "@/components/ShareButton";

interface IProps {
  productData: Product | null;
}

const ProductTop = (props: IProps) => {
  const { system, setSystem } = useSystem();
  const { user } = useUser();
  const { productData } = props;
  const t = useTranslations("");
  const locale = useLocale();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [activeThumb, setActiveThumb] = useState(0);
  const [images, setImages] = useState([]);
  const [variations, setVariations] = useState<any>(null);
  const unixTime = Math.floor(Date.now() / 1000);
  const selectedShop = get(system, 'selectedShop');

  useEffect(() => {
    loadVariations();
    if (productData?.file) {
      setImages(
        [productData.file, ...productData.files].reduce(
          (prev, curr) => [...prev, curr.thumbnails.normal],
          []
        )
      );
    }
  }, []);
  const isWaiting = system.waiting_products.some((item) => item.product_id === productData?.id);

  const loadVariations = () => {
    axios
      .get(
        `${process.env.NEXT_PUBLIC_API_URL}/products/${productData?.id
        }/variations?_f=json&_l=${locale}&_t=${Date.now()}&shop_id=${get(selectedShop, 'id')}`
      )
      .then(({ data }) => {
        setVariations(data);
      })
      .catch(() => { });
  };

  const incrementQuantity = () => {
    if (quantity + 1 <= productQuantity) {
      setQuantity((prev) => prev + 1);
    }
  };
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const cartItems = system.cart;
  const onCart = cartItems.find((c) => c.product_id === productData?.id);

  const handleClickOnCart = () => {
    if (user) {
      if (onCart) {
        detach();
      } else {
        attach();
      }
    } else {
      router.push("/auth");
    }
  };

  const loadNotifies = () => {
    const token = localStorage.getItem("token");
    getAll<WaitingProduct>("/profile/product-notifies", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((data) => {
      setSystem((prev) => {
        return {
          ...prev,
          waiting_products: data.data || [],
        };
      });

    }).catch(() => { });
  };

  const handleClickOnNotify = () => {
    api.post(`/profile/product-notifies/${productData?.id}`).then(() => {
      toast.success("Вы успешно подписались на уведомления о товаре!");
      loadNotifies()
    }).catch((e) => {
      const errorMessage = get(e, "response.data.errorMessage");
      const message = get(e, "response.data.message");
      toast.error(errorMessage ? errorMessage : message);
    });
  }

  function attach() {
    setLoading(true);
    try {
      api
        .post("/profile/cart/attach", {
          product_id: productData.id,
          quantity: quantity,
        })
        .then((r) => {
          loadCartProducts();
          setLoading(false);
        })
        .catch((e) => {
          const errorMessage = get(e, "response.data.errorMessage");
          const message = get(e, "response.data.message");
          toast.error(errorMessage ? errorMessage : message);
          setLoading(false);
        });
    } catch (e) {
      toast.error("Произошла ошибка при выполнении запроса.");
      setLoading(false);
    }
  }
  function detach() {
    setLoading(true);
    try {
      api
        .post("/profile/cart/detach-from-cart", {
          product_id: productData.id,
        })
        .then((r) => {
          // toast.warning("Товар удалён из корзины!");
          loadCartProducts();
          setLoading(false);
        })
        .catch((e) => {
          const errorMessage = get(e, "response.data.errorMessage");
          const message = get(e, "response.data.message");
          toast.error(errorMessage ? errorMessage : message);
          setLoading(false);
        });
    } catch (e) {
      toast.error("Произошла ошибка при выполнении запроса.");
      setLoading(false);
    }
  }

  const loadCartProducts = () => {
    const token = localStorage.getItem("token");
    getWithoutPagination(
      `/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate,product.recommended_products.product.file,product.recommended_products.product.translate&_t=${unixTime}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((data: CartItem[]) => {
        setSystem((prev) => {
          return {
            ...prev,
            cart: data,
          };
        });
      })
      .catch(() => { });
  };

  const name = get(productData, "translate.name", "");
  const productQuantity = get(productData, "quantity")
    ? Number(productData.quantity)
    : 0;
  const options = get(productData, "options", [])
    .slice(0, 2)
    .sort((a, b) => a.option_id - b.option_id);

  const currentTimestamp = Math.floor(Date.now() / 1000);
  const promotion_group = get(productData, "promotion_group") || {
    status: 0,
    start_date: undefined,
    end_date: undefined,
  };
  const promotion_group_percent = Number(
    get(productData, "promotion_group.percent", 0)
  );
  const is_active_promotion_group =
    promotion_group.status === 1 &&
    promotion_group.start_date < currentTimestamp &&
    promotion_group.end_date > currentTimestamp;
  const price = get(productData, "price") ? Number(productData.price) : 0;

  const recommended = system.recommendedProducts.filter(r => r.id !== get(productData, 'id'));
  return (
    <div className="max-md:hidden">
      <h1 className="text-sm font-semibold text-[#1a1a1a] leading-tight mb-2.5 min-[1000px]:hidden">
        {name}
      </h1>

      <div className="product-single-top">
        {/* Product Images Section */}

        <div className="product-single-top__left">
          <div className="relative border border-[#e0e0e0] rounded-lg p-4 mb-4">
            {/* Discount Badge */}
            {is_active_promotion_group && (
              <div className="absolute top-4 left-4 bg-[#00b050] text-white font-bold text-sm py-1 px-2 rounded-md z-10">
                -{promotion_group_percent}%
              </div>
            )}

            {/* Wishlist Button */}
            <Favorite item={productData} />

            <div className="absolute top-[60px] right-[16px] z-10">
                    <ShareButton
                      title={name}
                      description={get(productData, 'translate.description', '')}
                      imageUrl={get(productData, 'file.path', '')}
                      iconOnly={true}
                      isMobile={false}
                    />
                  </div>

            {/* Main Product Image Carousel */}
            <Gallery>
              <div className="flex justify-center">
                {images && (
                  <Swiper
                    className="w-full"
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[Navigation, Thumbs]}
                    onSlideChange={(swiper) =>
                      setActiveThumb(swiper.activeIndex)
                    } // <-- track active
                  >
                    {images.map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <Item
                          key={idx}
                          original={img.src}
                          thumbnail={img.src}
                          width={900}
                          height={900}
                        >
                          {({ ref, open }) => {
                            return (
                              <Image
                                ref={ref as any}
                                onClick={open}
                                src={img.src}
                                alt={name}
                                width={493}
                                height={466}
                                className="h-[400px] object-contain cursor-pointer"
                                priority={idx === 0}
                              // onClick={() => {
                              //   setLightboxIndex(idx);
                              //   setLightboxOpen(true);
                              // }}
                              />
                            );
                          }}
                        </Item>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}
              </div>
            </Gallery>
          </div>

          {/* Thumbnail Images Carousel */}
          <div className="flex gap-5">
            {images && (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={20}
                slidesPerView={4}
                watchSlidesProgress={true}
                modules={[Thumbs]}
                className="w-full"
              >
                {images.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <div
                      className={`border ${activeThumb === idx
                        ? "border-[#ff4d6d]"
                        : "border-[#e0e0e0]"
                        } rounded-lg p-2 flex items-center justify-center cursor-pointer`}
                    >
                      <Image
                        src={img.src}
                        alt={name}
                        width={109}
                        height={109}
                        className="object-contain"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>

        <div className="max-[845px]:w-full">
          {/* Product Details Section */}
          <div className="flex max-[1200px]:flex-col max-[845px]:flex-row items-start">
            <div className="product-single-top__center">
              {/* Ratings */}
              {/*<div className="flex items-center gap-2 mb-3">*/}
              {/*  <div className="flex">*/}
              {/*    {[1, 2, 3, 4, 5].map((star) => (*/}
              {/*      <svg*/}
              {/*        key={star}*/}
              {/*        className="w-5 h-5 text-[#ff9017]"*/}
              {/*        fill="currentColor"*/}
              {/*        viewBox="0 0 20 20"*/}
              {/*      >*/}
              {/*        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />*/}
              {/*      </svg>*/}
              {/*    ))}*/}
              {/*  </div>*/}
              {/*  <span className="text-[#ff9017] font-medium">4.7</span>*/}
              {/*  <span className="text-[#7d7d7d] text-sm">(171)</span>*/}
              {/*</div>*/}

              {/* Product Title */}
              <h1 className="text-2xl font-semibold text-[#1a1a1a] leading-tight mb-2.5 max-[1000px]:hidden">
                {name}
              </h1>

              {/* Availability */}
              <div className="mb-6 mt-6">
                <div className="flex items-center gap-2 text-[18px] leading-[1]">
                  <span className="text-[#000000] font-bold">
                    {t("Availability")}:
                  </span>
                  {productQuantity > 0 ? (
                    <span className="text-[#0ba95a]">{t("In stock")}</span>
                  ) : (
                    <span className="text-[#db4444]">{t("Out of stock")}</span>
                  )}
                </div>
              </div>

              {options.length > 1 && (
                <>
                  {options.map((option, i) => {
                    return (
                      <ProductVariationItem
                        key={option.option_id}
                        {...{ option, variations, locale }}
                        otherOption={i === 0 ? options[1] : options[0]}
                        index={i}
                      />
                    );
                  })}
                </>
              )}

              {options.length === 1 &&
                options.map((option) => {
                  const variationSlugs = variations
                    ? Object.keys(variations[option.option_id])
                    : [];
                  const activeValue = get(option, "value");
                  return (
                    <div className="mb-6" key={option.option_id}>
                      <div className="flex items-center gap-2 mb-2 text-[18px] leading-[1]">
                        <span className="text-[#1a1a1a]">
                          {get(option, `option.name_${locale}`)}:
                        </span>
                        <span className="text-[#1a1a1a] font-bold">
                          {activeValue}
                        </span>
                      </div>
                      {Array.isArray(variationSlugs) &&
                        variationSlugs.length > 0 && (
                          <div className="flex flex-wrap gap-3 text-[18px] font-semibold text-[#000000]">
                            {variationSlugs.map((slug, index) => {
                              const value = variations[option.option_id][slug];
                              return (
                                <button
                                  onClick={() =>
                                    router.push(`/products/detail/${slug}`)
                                  }
                                  key={index}
                                  className={`px-5 py-[10px] rounded-[18px] border cursor-pointer ${activeValue === value
                                    ? "border-[#ff4d6d]"
                                    : "border-[#e0e0e0]"
                                    } text-center`}
                                >
                                  <div
                                    className={
                                      activeValue === value
                                        ? "text-[#1a1a1a]"
                                        : "text-[#1a1a1a]"
                                    }
                                  >
                                    {value}
                                  </div>
                                  {/*<div*/}
                                  {/*    className={`text-[18px] leading-[1.5] font-medium text-[#ff385c] ${*/}
                                  {/*        selectedPackage === index*/}
                                  {/*            ? "text-[#ff4d6d]"*/}
                                  {/*            : "text-[#7d7d7d]"*/}
                                  {/*    }`}*/}
                                  {/*>*/}
                                  {/*  432,046 UZS*/}
                                  {/*</div>*/}
                                </button>
                              );
                            })}
                          </div>
                        )}
                    </div>
                  );
                })}

              {get(productData, "translate.details") && (
                <div
                  className="editor-content"
                  dangerouslySetInnerHTML={{
                    __html: get(
                      productData,
                      "translate.details",
                      "There is no description"
                    ),
                  }}
                ></div>
              )}


            </div>

            {/* Price and Actions Section */}
            <div className="product-single-top__right relative">
              {loading && (
                <div className="absolute inset-0 flex justify-center items-center bg-[rgba(255,255,255,0.5)] z-10">
                  <div
                    className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin"
                    style={{
                      borderColor: "var(--third-color)",
                      borderTopColor: "transparent",
                    }}
                  ></div>
                </div>
              )}

              <div className="flex flex-col gap-5">
                <div>
                  <div className="text-[#1a1a1a] font-medium mb-1">
                    {t("Price")}:
                  </div>
                  {is_active_promotion_group ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[#7d7d7d] line-through">
                        {helpers.convertToReadable(price)} сум
                      </span>
                      <span className="text-[#00b050] text-2xl font-bold">
                        {helpers.convertToReadable(
                          price - (price * promotion_group_percent) / 100
                        )}{" "}
                        сум
                      </span>
                    </div>
                  ) : (
                    <span className="text-[#00b050] text-2xl font-bold">
                      {helpers.convertToReadable(price)} сум
                    </span>
                  )}
                </div>

                <div>
                  {(productQuantity === quantity && !onCart) && (
                    <div className="text-[#1a1a1a] font-medium mb-1">
                      Максимум {productQuantity} ед. в заказе
                    </div>
                  )}

                  {/* Quantity Selector */}
                  {(productQuantity > 0 && !onCart) && (
                    <div className="flex items-center border border-[#e0e0e0] rounded-full w-full">
                      <button
                        className="w-12 h-12 flex items-center justify-center text-[#7d7d7d] cursor-pointer"
                        onClick={decrementQuantity}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <div className="flex-1 text-center font-medium">
                        {quantity.toString().padStart(2, "0")}
                      </div>
                      <button
                        className="w-12 h-12 flex items-center justify-center text-[#7d7d7d] cursor-pointer"
                        onClick={incrementQuantity}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Add to Cart Button */}
                {!isWaiting && (onCart ? (
                  <button
                    onClick={handleClickOnCart}
                    className="cursor-pointer border border-[#e0e0e0] hover:bg-[#f5f5f5] text-[#1a1a1a] font-medium py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {t("Remove from cart")}
                  </button>
                ) : get(productData, "quantity") === 0 ? (
                  <button
                    onClick={handleClickOnNotify}
                    className="cursor-pointer bg-[#00b050] hover:bg-[#00b04fd7] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors"
                  >
                    <BellPlus className="w-5 h-5" />
                    {t("Уведомить меня")}
                  </button>
                ) : (
                  <button
                    onClick={handleClickOnCart}
                    className="cursor-pointer bg-[#ff4d6d] hover:bg-[#ff3a5f] text-white font-medium py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {t("Add to cart")}
                  </button>
                ))}

                {
                  isWaiting && (
                    <div className="flex gap-2 p-4 border border-[#00800026] rounded-[8px]" style={{ background: '#00800026' }}>
                      <CircleCheck size={20} className="shrink-0" color="green" />
                      <div>
                        <p className="font-medium">Мы сообщим вам, когда этот товар снова появится в наличии.</p>
                      </div>
                    </div>
                  )
                }
              </div>
            </div>
          </div>

          {(recommended.length > 0 && get(productData, 'quantity') > 0) && (
              <Recommended {...{recommended, productData}} />
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductTop;
