import Bestsellers from "@/app/[locale]/bestsellers";
import BrandsCarousel from "@/app/[locale]/brands-carousel";
import HeroSection from "@/app/[locale]/hero-section";
import Recommended from "@/app/[locale]/recommended";
import ShopByCategory from "@/app/[locale]/shop-by-category";
import New from "@/app/[locale]/new";
import Trending from "@/app/[locale]/trending";
import LowPrices from "@/app/[locale]/lowPrices";
import FooterMobile from "@/components/footer/footer-mobile";
import HeaderMobile from "@/components/header/header-mobile";

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

async function getLowPriceProducts(lang: string, shopId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=low_prices&_l=${lang}&shop_id=${shopId}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getTrendingNowProducts(lang: string, shopId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=low_sellers&_l=${lang}&shop_id=${shopId}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getRecommendedProducts(lang: string, shopId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?sort=recommended&include=file,translate,promotionGroup&per_page=20&_l=${lang}&shop_id=${shopId}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getNewProducts(lang: string, shopId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=last_arrives&_l=${lang}&shop_id=${shopId}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function Home(props: Props) {
  const params = await props.params;
  const { locale, id } = params;
  const { data: trendingNowProducts } = await getTrendingNowProducts(locale, id);
  const { data: recommendedProducts } = await getRecommendedProducts(locale, id);
  const { data: newProducts } = await getNewProducts(locale, id);
  const { data: lowPriceProducts } = await getLowPriceProducts(locale, id);

  return (
    <div>
      <HeaderMobile />
      <HeroSection shop_id={id} />
      <BrandsCarousel shop_id={id}/>
      <Recommended items={recommendedProducts} />
      <LowPrices items={lowPriceProducts} />
      <ShopByCategory locale={locale} shop_id={id}/>
      <Trending items={trendingNowProducts} />
      <Bestsellers shop_id={id}/>
      <New items={newProducts} />
      <FooterMobile />
    </div>
  );
}
