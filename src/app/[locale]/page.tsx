import Bestsellers from "./bestsellers";
import BrandsCarousel from "./brands-carousel";
import Essentials from "./essentials";
import HeroSection from "./hero-section";
import MobileApp from "./mobile-app";
import Recommended from "./recommended";
import Reviews from "./reviews";
import ShopByCategory from "./shop-by-category";
import SpecialOffers from "./special-offers";
import Trending from "./trending";
import Why from "./why";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home(props: Props) {
  const params = await props.params;
  const { locale } = params;

  return (
    <div>
      <HeroSection />
      <BrandsCarousel />
      <Why locale={locale} />
      <Bestsellers />
      <Trending />
      <Recommended />
      <SpecialOffers />
      <Essentials />
      <ShopByCategory locale={locale}/>
      <Reviews />
      <MobileApp />
    </div>
  );
}
