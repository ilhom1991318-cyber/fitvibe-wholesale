import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import HeaderTop from "@/components/header/header-top";
import { UserProvider } from "@/context/user-context";
import { SystemProvider } from "@/context/system-context";
import { CategoriesProvider } from "@/context/categories-context";
import UserInitializer from "@/components/UserInitializer";
import { ToastContainer } from "react-toastify";
import "../globals.css";
import "react-toastify/dist/ReactToastify.css";
import { CartDrawer } from "@/components/CartDrawer";
import ChatWidget from "@/components/ChatWidget";

const gilroy = localFont({
  src: [
    {
      path: "../../fonts/Gilroy-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Heavy.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../fonts/Gilroy-Black.woff2",
      weight: "950",
      style: "normal",
    },
  ],
  variable: "--font-gilroy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fitvibe | это витамины, добавки и натуральные полезные продукты",
  description:
    "Более 50 000 топовых товаров для здоровья и хорошего самочувствия от проверенных брендов. Заказывайте их по лучшим ценам в рамках еженедельных предложений, с быстрой и доступной доставкой, а также с вознаграждениями",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <head>
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "t0qspxi121");
            `,
          }}
        />
      </head>
      <body className={`${gilroy.className} antialiased overflow-x-hidden`}>
        <NextIntlClientProvider>
          <UserProvider>
            <SystemProvider>
              <CategoriesProvider>
                <UserInitializer />
                <ToastContainer theme={"light"} autoClose={2000} />
                <div className="flex min-h-screen flex-col">
                  <HeaderTop />
                  <Header />
                  <main className="grow max-[1100px]:pb-[76px]">{children}</main>
                  <Footer />
                </div>
                <CartDrawer />
                <ChatWidget />
              </CategoriesProvider>
            </SystemProvider>
          </UserProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
