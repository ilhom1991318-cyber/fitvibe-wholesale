import { getAdvantages } from "@/lib/api/advantages";
import { cn } from "@/lib/utils";
import { Advantage } from "@/types/advantages";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

interface WhyProps {
  locale: string;
}

const getTitle = (adv: Advantage, locale: string) =>
  locale === "uz"
    ? adv.title_uz
    : locale === "en"
    ? adv.title_en
    : adv.title_ru;

const getDescription = (adv: Advantage, locale: string) =>
  locale === "uz"
    ? adv.description_uz
    : locale === "en"
    ? adv.description_en
    : adv.description_ru;

const Why = async ({ locale }: WhyProps) => {
  const lang = typeof locale === "string" ? locale : "ru";

  const t = await getTranslations("why");
  let advantages: Advantage[] = [];
  try {
    const res = await getAdvantages();
    advantages = res.data || [];
  } catch {
    advantages = [];
  }

  return (
    advantages.length > 0 && (
      <section className="pb-[77px]">
        <div className="container">
          <h2 className="mb-6 text-center font-bold text-[32px] max-md:text-base max-md:mb-4">
            {t("Why Fitvibe?")}
          </h2>
          <div
            className={cn(
              "grid grid-cols-4 gap-5",
              "max-[1000px]:grid-cols-2 max-md:gap-3"
            )}
          >
            {/* Dynamic advantages */}
            {advantages.map((adv) => (
              <div
                key={adv.id}
                className={cn(
                  "py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center",
                  "max-md:py-4 max-md:px-2"
                )}
              >
                <Image
                  src={adv.file?.thumbnails?.small?.src || "/icons/reward.svg"}
                  alt={getTitle(adv, lang) || "Alt text"}
                  width={48}
                  height={48}
                  className="mb-[33px] max-md:mb-4 max-md:size-9"
                />
                <div className="max-w-[231px] w-full">
                  <h3 className="mb-3 font-bold text-[22px] leading-tight max-md:text-base max-md:mb-1.5">
                    {getTitle(adv, lang)}
                  </h3>
                  <p className="text-[16px] leading-normal text-[#414141] max-md:text-[12px]">
                    {getDescription(adv, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  );
};

export default Why;
