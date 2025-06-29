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

async function getTrendingNowProducts(lang) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?include=file,translate,promotionGroup&per_page=20&sort=-id&_l=${lang}`,
    );

    if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error("Failed to fetch data");
    }

    return res.json();
}

export default async function Home(props: Props) {
    const params = await props.params;
    const {locale} = params;
    const {data: trendingNowProducts} = await getTrendingNowProducts(locale);

    return (
        <div>
            <HeroSection/>
            <BrandsCarousel/>
            <ShopByCategory locale={locale}/>
            <Trending items={trendingNowProducts}/>
            <Bestsellers/>
            <Recommended/>
            <SpecialOffers/>
            <Why locale={locale}/>
            <Essentials/>
            <Reviews/>
            <MobileApp/>
        </div>
    );
}
