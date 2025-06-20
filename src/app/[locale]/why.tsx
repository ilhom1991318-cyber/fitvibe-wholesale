import { getAdvantages } from "@/lib/api/advantages";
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
    <section className="pb-[77px]">
      <div className="container">
        <h2 className="mb-6 text-center font-bold text-[32px]">
          {t("Why FitVibe?")}
        </h2>
        <div className="grid grid-cols-4 gap-5">
          {/* Dynamic advantages */}
          {advantages.map((adv) => (
            <div
              key={adv.id}
              className="py-7.5 flex flex-col items-center border border-[#e4e4e4] rounded-[20px] text-center"
            >
              <Image
                src={
                  adv.file?.thumbnails?.icon?.src ||
                  adv.file?.thumbnails?.small?.src ||
                  adv.file?.thumbnails?.normal?.src ||
                  "/icons/reward.svg"
                }
                alt={getTitle(adv, lang)}
                width={48}
                height={48}
                className="mb-[33px]"
              />
              <div className="max-w-[231px] w-full">
                <h3 className="mb-1.5 font-bold text-[26px]">
                  {getTitle(adv, lang)}
                </h3>
                <p className="text-[18px] leading-normal text-[#414141]">
                  {getDescription(adv, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Why;
