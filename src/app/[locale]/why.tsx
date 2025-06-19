import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const Why = () => {
  const t = useTranslations("why");

  return (
    <section className="pb-[77px]">
      <div className="container">
        <h2 className="mb-6 text-center font-bold text-[32px]">
          {t("Why FitVibe?")}
        </h2>
        <div className="grid grid-cols-4 gap-5">
          <div className="py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center">
            <Image
              src="/icons/reward.svg"
              alt="Reward icon"
              width={48}
              height={48}
              className="mb-[33px]"
            />
            <div className="max-w-[231px] w-full">
              <h3 className="mb-1.5 font-bold text-[26px]">
                {t("authenticProducts", { count: 50000 })}
              </h3>
              <p className="text-[18px] leading-normal text-[#414141]">
                {t("Directly sourced products from authorized distributors")}
              </p>
            </div>
          </div>
          <div className="py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center">
            <Image
              src="/icons/fresh.svg"
              alt="Reward icon"
              width={48}
              height={48}
              className="mb-[33px]"
            />
            <div className="max-w-[231px] w-full">
              <h3 className="mb-1.5 font-bold text-[26px]">
                {t("Freshness guaranteed")}
              </h3>
              <p className="text-[18px] leading-normal text-[#414141]">
                {t("freshnessDescription")}
              </p>
            </div>
          </div>
          <div className="py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center">
            <Image
              src="/icons/24-7.svg"
              alt="Reward icon"
              width={48}
              height={48}
              className="mb-[33px]"
            />
            <div className="max-w-[231px] w-full">
              <h3 className="mb-1.5 font-bold text-[26px]">
                {t("24/7 customer service")}
              </h3>
              <p className="text-[18px] leading-normal text-[#414141]">
                {t("customerServiceDescription")}
              </p>
            </div>
          </div>
          <div className="py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center">
            <Image
              src="/icons/reviews.svg"
              alt="Reward icon"
              width={48}
              height={48}
              className="mb-[33px]"
            />
            <div className="max-w-[231px] w-full">
              <h3 className="mb-1.5 font-bold text-[26px]">
                {t("Genuine reviews")}
              </h3>
              <p className="text-[18px] leading-normal text-[#414141]">
                {t("verifiedReviews")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Why;
