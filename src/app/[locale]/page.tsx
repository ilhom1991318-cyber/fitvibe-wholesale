import Bestsellers from "./bestsellers";
import BrandsCarousel from "./brands-carousel";
import HeroSection from "./hero-section";
import Recommended from "./recommended";
import ShopByCategory from "./shop-by-category";
import New from "./new";
import Trending from "./trending";
import Why from "./why";
import BlogsSlider from "./blogs-slider";
import LowPrices from "@/app/[locale]/lowPrices";
import BannerSection from "@/components/BannerSection";
import HomePageInitializer from "@/components/HomePageInitializer";
// import Essentials from "./essentials";

// import MobileApp from "./mobile-app";
import FooterMobile from "@/components/footer/footer-mobile";
import HeaderMobile from "@/components/header/header-mobile";
// import Reviews from "./reviews";

type Props = {
  params: Promise<{ locale: string }>;
};

async function getLowPriceProducts(lang: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=low_prices&_l=${lang}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getTrendingNowProducts(lang: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=low_sellers&_l=${lang}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getRecommendedProducts(lang: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?sort=recommended&include=file,translate,promotionGroup&per_page=20&_l=${lang}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

async function getNewProducts(lang: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=last_arrives&_l=${lang}`
  );

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function Home(props: Props) {
  const params = await props.params;
  const { locale } = params;
  const { data: trendingNowProducts } = await getTrendingNowProducts(locale);
  const { data: recommendedProducts } = await getRecommendedProducts(locale);
  const { data: newProducts } = await getNewProducts(locale);
  const { data: lowPriceProducts } = await getLowPriceProducts(locale);

  return (
    <div>
      <HomePageInitializer />
      <HeaderMobile />
      <HeroSection />
      <BrandsCarousel />
      <Recommended items={recommendedProducts} />
      <LowPrices items={lowPriceProducts} />
      <ShopByCategory locale={locale} />
      <Trending items={trendingNowProducts} />
      <Bestsellers />
      <New items={newProducts} />
      <Why locale={locale} />
      <BlogsSlider />
      {/* <Essentials /> */}
      {/*<Reviews />*/}
      {/* <MobileApp /> */}
      <FooterMobile />
    </div>
  );
}
