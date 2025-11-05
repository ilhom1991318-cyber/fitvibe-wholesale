import Bestsellers from "./bestsellers";
import BrandsCarousel from "./brands-carousel";
import HeroSection from "./hero-section";
import Recommended from "./recommended";
import ShopByCategory from "./shop-by-category";
import New from "./new";
import Trending from "./trending";
import Why from "./why";
import BlogsSlider from "./blogs-slider";
import HomePageInitializer from "@/components/HomePageInitializer";
import FooterMobile from "@/components/footer/footer-mobile";
import HeaderMobile from "@/components/header/header-mobile";

type Props = {
    params: Promise<{ locale: string }>;
};

function getTimestamp() {
    return `_t=${Date.now()}`;
}

async function getTrendingNowProducts(lang: string) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?is_wholesale=1&include=file,translate&per_page=20&sort=low_sellers&_l=${lang}&${getTimestamp()}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch trending products");
    }

    return res.json();
}

async function getRecommendedProducts(lang: string) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?is_wholesale=1&sort=recommended&include=file,translate&per_page=20&_l=${lang}&${getTimestamp()}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch recommended products");
    }

    return res.json();
}

async function getNewProducts(lang: string) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?is_wholesale=1&include=file,translate&per_page=20&sort=last_arrives&_l=${lang}&${getTimestamp()}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch new products");
    }

    return res.json();
}

export default async function Home(props: Props) {
    const params = await props.params;
    const { locale } = params;

    const [trendingRes, recommendedRes, newRes] = await Promise.all([
        getTrendingNowProducts(locale),
        getRecommendedProducts(locale),
        getNewProducts(locale),
    ]);

    const { data: trendingNowProducts } = trendingRes;
    const { data: recommendedProducts } = recommendedRes;
    const { data: newProducts } = newRes;

    return (
        <div>
            <HomePageInitializer />
            <HeaderMobile />
            <HeroSection />
            <BrandsCarousel />
            <Recommended items={recommendedProducts} />
            <ShopByCategory locale={locale} />
            <Trending items={trendingNowProducts} />
            <Bestsellers />
            <New items={newProducts} />
            <Why locale={locale} />
            <BlogsSlider />
            <FooterMobile />
        </div>
    );
}
