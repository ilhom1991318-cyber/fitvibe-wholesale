"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getOrders } from "@/lib/api/orders";
import { Order } from "@/types/orders";
import { ApiResponse } from "@/types/api";

const Page = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [openAccordion, setOpenAccordion] = useState<string[]>([]);

  useEffect(() => {
    setLoading(true);
    getOrders({
      include: "goods.product.file,branch,address",
    })
      .then((response: ApiResponse<Order>) => {
        console.log(response);
        setOrders(response.data || []);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status: number) => {
    switch (status) {
      case 1: // STATUS_CREATED
        return {
          text: "Created",
          color: "text-[#ff9211]",
          bg: "bg-[#f7f8f7]",
        };
      case 10: // STATUS_COMPLETED
        return {
          text: "Completed",
          color: "text-[#00b050]",
          bg: "bg-[#f0f8f0]",
        };
      case 11: // STATUS_REJECTED
        return {
          text: "Rejected",
          color: "text-[#ff0000]",
          bg: "bg-[#fff0f0]",
        };
      default:
        return {
          text: "Unknown",
          color: "text-gray-500",
          bg: "bg-gray-100",
        };
    }
  };

  const formatPrice = (price: string) => {
    return parseInt(price).toLocaleString() + " so'm";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading orders...</div>;
  }

  return (
    <section className="space-y-5">
      {orders.length === 0 ? (
        <div className="text-center p-8">
          <p className="text-gray-500">No orders found</p>
        </div>
      ) : (
        orders.map((order) => {
          const statusInfo = getStatusBadge(order.status);
          return (
            <Card
              key={order.id}
              className="p-[15px] shadow-none border-[#DCDCDC] gap-0"
            >
              <div className="flex items-center gap-[70px] mb-3.5">
                <strong className="font-semibold text-[21px] leading-[1] text-black">
                  Order ID:
                </strong>
                <strong className="font-semibold text-[21px] leading-[1] text-black">
                  {order.id}
                </strong>
              </div>

              <div className="mb-[15px]">
                <div className="flex items-center gap-5.5">
                  <span className="w-[135px] text-[#11111180] text-base">
                    Status:
                  </span>
                  <div className="flex items-center gap-2.5">
                    <Badge
                      variant="default"
                      className={`py-2 px-[15px] rounded-[50px] ${statusInfo.bg} text-[18px] font-medium leading-normal ${statusInfo.color}`}
                    >
                      {statusInfo.text}
                    </Badge>
                    <p>Updated {formatDate(order.updated_at)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5.5">
                  <span className="w-[135px] text-[#11111180] text-base">
                    Order date:
                  </span>
                  <p className="font-medium text-base">
                    {formatDate(order.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-5.5">
                  <span className="w-[135px] text-[#11111180] text-base">
                    {order.delivery_type === 1
                      ? "Delivery address:"
                      : "Pickup point:"}
                  </span>
                  <p className="font-medium text-base">
                    {order.delivery_type === 1
                      ? order.address?.address || "N/A"
                      : order.branch?.address_ru || "N/A"}
                  </p>
                </div>
                <div className="flex items-center gap-5.5">
                  <span className="w-[135px] text-[#11111180] text-base">
                    Total price:
                  </span>
                  <p className="font-medium text-base">
                    {formatPrice(order.total_price)}
                  </p>
                </div>
              </div>

              <Accordion
                type="multiple"
                value={openAccordion}
                onValueChange={setOpenAccordion}
                className="space-y-6"
              >
                <AccordionItem value={order.id.toString()} className="pb-0">
                  <AccordionTrigger className="px-5 py-3 items-center hover:no-underline text-left bg-[#F7F8F7]">
                    <span className="text-lg font-medium">
                      {order.goods.length} product
                      {order.goods.length > 1 ? "s" : ""}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-5 px-0 pb-0">
                    {order.goods.map((good) => (
                      <div key={good.id} className="mb-5 flex space-x-4">
                        <Image
                          src={
                            good.product.file?.thumbnails?.small?.src ||
                            "/images/product-placeholder.png"
                          }
                          width={125}
                          height={125}
                          alt={good.product.name}
                          className="block border border-[#00000026] rounded-[8px] object-cover"
                        />
                        <div className="flex justify-between items-center grow">
                          <div>
                            <div className="flex items-center gap-5.5">
                              <span className="w-[135px] text-[#11111180] text-base">
                                Product name:
                              </span>
                              <p className="font-medium text-base">
                                {good.product.name}
                              </p>
                            </div>
                            <div className="flex items-center gap-5.5">
                              <span className="w-[135px] text-[#11111180] text-base">
                                Quantity:
                              </span>
                              <p className="font-medium text-base">
                                {good.quantity}
                              </p>
                            </div>
                            <div className="flex items-center gap-5.5">
                              <span className="w-[135px] text-[#11111180] text-base">
                                UPC:
                              </span>
                              <p className="font-medium text-base">
                                {good.product.upc}
                              </p>
                            </div>
                            <div className="flex items-center gap-5.5">
                              <span className="w-[135px] text-[#11111180] text-base">
                                Price:
                              </span>
                              <p className="font-medium text-base">
                                {formatPrice(good.price)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Card>
          );
        })
      )}
    </section>
  );
};

export default Page;
