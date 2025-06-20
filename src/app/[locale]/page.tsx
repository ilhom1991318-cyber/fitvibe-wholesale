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
  params: { locale: string };
};

export default function Home({ params }: Props) {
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
      <ShopByCategory />
      <Reviews />
      <MobileApp />
    </div>
  );
}
