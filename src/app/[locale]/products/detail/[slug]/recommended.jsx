'use client';
import React, {useEffect, useState} from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import get from "lodash/get";
import { Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import helpers from "@/helpers";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import {useSystem} from "@/context/system-context";
import {useRouter} from "next/navigation";

const Recommended = ({ recommended=[], productData }) => {
  // State to track which products are checked
  const [checkedProducts, setCheckedProducts] = useState({});
  const [items, setItems] = useState([]);
  const { loadCartProducts } = useSystem();
  const router = useRouter()
  const recommended_products = get(productData, 'recommended_products', []).reduce((prev, curr) => [...prev, { ...curr.product, discount_percent: curr.discount_percent }], []);

  useEffect(() => {
    if(recommended_products.length > 0){
      console.log(recommended_products)
      setCheckedProducts([productData, ...recommended_products].reduce((acc, product) => {
        acc[product.id] = true; // All checked by default
        return acc;
      }, {}))
      setItems([productData, ...recommended_products])
    }else{
      const random = recommended.sort(() => 0.5 - Math.random()).slice(0, 2)
      setCheckedProducts([productData, ...random].reduce((acc, product) => {
        acc[product.id] = true; // All checked by default
        return acc;
      }, {}))
      setItems([productData, ...random])
    }
  }, []);

  const [loading, setLoading] = useState(false);

  // Handle checkbox change
  const handleCheckboxChange = (productId, checked) => {
    setCheckedProducts((prev) => ({
      ...prev,
      [productId]: checked,
    }));
  };

  // Get selected product IDs
  const getSelectedProductIds = () => {
    return Object.entries(checkedProducts)
      .filter(([_, isChecked]) => isChecked)
      .map(([productId, _]) => parseInt(productId));
  };

  // Handle add to cart
  const handleAddToCart = async () => {
    const selectedProductIds = getSelectedProductIds();

    if (selectedProductIds.length === 0) {
      toast.error("Выберите хотя бы один товар");
      return;
    }

    setLoading(true);

    try {
      if (selectedProductIds.length === recommended_products.length + 1) {
        // All products are selected - use single endpoint
        await api.post("/profile/cart/attach", {
          product_id: productData.id, // or however you want to handle this
          quantity: 1,
          with_recommended: 1,
        });
      } else {
        // Some products are selected - use multi endpoint
        await api.post("/profile/cart/attach/multi", {
          product_ids: selectedProductIds,
        });
      }

      toast.success("Товары успешно добавлены в корзину!");
      setTimeout(() => {
        loadCartProducts()
        router.push('/shopping-cart')
      }, 200)
    } catch (error) {
      console.log(error)
      const errorMessage =
        get(error, "response.data.errorMessage") ||
        get(error, "response.data.message") ||
        "Произошла ошибка при добавлении в корзину";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-[30px] pl-4.5 max-md:pl-0">
      <div className="flex flex-row items-start gap-6 max-[1240px]:flex-col">
        <div className="flex justify-center">
          {items.map((product, index) => (
            <div key={product.id} className="flex items-center">
              <Card
                className={`w-[100px] h-[120px] border-2 rounded-lg flex flex-col gap-2 items-center justify-center p-2 relative transition-all duration-200 ${
                  checkedProducts[product.id]
                    ? "border-blue-500 opacity-100"
                    : "border-gray-300 opacity-50"
                }`}
              >
                {(() => {
                  const currentTimestamp = Math.floor(Date.now() / 1000);
                  const promotion_group = get(product, "promotion_group") || {
                    status: 0,
                  };
                  const promotion_group_percent = Number(
                    get(product, "promotion_group.percent", 0)
                  );
                  const is_active_promotion_group =
                    promotion_group.status === 1 &&
                    promotion_group.start_date < currentTimestamp &&
                    promotion_group.end_date > currentTimestamp;

                  if (get(product, "discount_percent")) {
                    return (
                      <Badge
                        className={`absolute top-2 left-2 w-[40px] h-[30px] p-0 text-sm font-bold rounded-[6px] transition-all duration-200 z-10 max-[430px]:text-[10px] ${
                          checkedProducts[product.id]
                            ? "bg-[#0ba95a]"
                            : "bg-gray-400"
                        }`}
                      >
                        -{get(product, "discount_percent")}%
                      </Badge>
                    );
                  }

                  if (is_active_promotion_group) {
                    return (
                      <Badge
                        className={`absolute top-2 left-2 w-[40px] h-[30px] p-0 text-sm font-bold rounded-[6px] transition-all duration-200 z-10 ${
                          checkedProducts[product.id]
                            ? "bg-[#0ba95a]"
                            : "bg-gray-400"
                        }`}
                      >
                        -{promotion_group_percent}%
                      </Badge>
                    );
                  }
                  return null;
                })()}
                <img
                  src={get(product, "file.thumbnails.small.src")}
                  alt={`Продукт ${product.id}`}
                  className={`w-[67px] h-[67px] object-contain transition-all duration-200 ${
                    checkedProducts[product.id] ? "" : "grayscale"
                  }`}
                />
                {/* Price display */}
                {(() => {
                  const currentTimestamp = Math.floor(Date.now() / 1000);
                  const promotion_group = get(product, "promotion_group") || {
                    status: 0,
                  };
                  const promotion_group_percent = Number(
                    get(product, "promotion_group.percent", 0)
                  );
                  const is_active_promotion_group =
                    promotion_group.status === 1 &&
                    promotion_group.start_date < currentTimestamp &&
                    promotion_group.end_date > currentTimestamp;
                  const price = get(product, "price")
                    ? Number(product.price)
                    : 0;

                  const priceTextClass = checkedProducts[product.id]
                    ? "text-[#3AB57C]"
                    : "text-gray-400";

                  if (get(product, "discount_percent")) {
                    return (
                      <div
                        className={`${priceTextClass} font-bold text-[12px] transition-all duration-200`}
                      >
                        {helpers.convertToReadable(
                          price -
                            (price * get(product, "discount_percent")) / 100
                        )}{" "}
                        сум
                      </div>
                    );
                  } else if (is_active_promotion_group) {
                    return (
                      <>
                        <div>
                          <div
                            className={`line-through text-xs transition-all duration-200 ${
                              checkedProducts[product.id]
                                ? "text-third"
                                : "text-gray-400"
                            }`}
                          >
                            {helpers.convertToReadable(price)} сум
                          </div>
                          <div
                            className={`${priceTextClass} font-bold text-[12px] transition-all duration-200`}
                          >
                            {helpers.convertToReadable(
                              price - (price * promotion_group_percent) / 100
                            )}{" "}
                            сум
                          </div>
                        </div>
                      </>
                    );
                  } else {
                    return (
                      <span
                        className={`${priceTextClass} font-bold text-[12px] transition-all duration-200`}
                      >
                        {helpers.convertToReadable(price)} сум
                      </span>
                    );
                  }
                })()}
              </Card>
              {index < items.length - 1 && (
                <div className="flex items-center justify-center w-6 h-6 rounded-full text-white text-lg font-light">
                  <Plus className="w-4 h-4" color={'#155dfc'} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="w-full bg-blue-50 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full mr-2"></span>
            <span className="text-base font-semibold text-gray-800">
              Текущие товары ({items.length})
            </span>
          </div>

          <div className="space-y-2 mb-6">
            {items.map((item, index) => (
              <div key={index} className="flex items-start gap-2">
                <Checkbox
                  checked={checkedProducts[item.id] || false}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange(item.id, checked)
                  }
                  className="mt-1"
                />
                <span className="text-sm text-gray-700 leading-tight">
                  {get(item, "translate.name")}
                </span>
              </div>
            ))}
          </div>

          <Button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg flex items-center justify-center disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={loading || getSelectedProductIds().length === 0}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {loading ? "Добавляем..." : "Добавить в корзину"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Recommended;
