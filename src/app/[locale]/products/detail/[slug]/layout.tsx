import { Metadata } from "next";
import { getSingleProduct } from "@/lib/api/getProducts";

// Generate metadata for product page
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string; locale: string }>
}): Promise<Metadata> {
  const { slug, locale } = await params;

  try {
    const product = await getSingleProduct(slug, locale as "uz" | "ru" | "en");

    if (!product) {
      return {
        title: "Product Not Found",
        description: "The requested product could not be found."
      };
    }



    const productName = product.translate?.name || "Product";
    const productDescription = "Более 50 000 топовых товаров для здоровья и хорошего самочувствия от проверенных брендов. Заказывайте их по лучшим ценам в рамках еженедельных предложений, с быстрой и доступной доставкой, а также с вознаграждениями."
    const productImage = product.file.thumbnails.small.src;
    const productUrl = `https://fitvibe.uz/${locale}/products/detail/${slug}`;

    return {
      title: `${productName} | FitVibe`,
      description: productDescription,
      openGraph: {
        title: productName,
        description: productDescription,
        type: "website",
        url: productUrl,
        images: [
          {
            url: productImage,
            width: 1200,
            height: 630,
            alt: productName,
          },
        ],
        siteName: "FitVibe",
        locale: locale,
      },
      twitter: {
        card: "summary_large_image",
        title: productName,
        description: productDescription,
        images: [productImage],
      },
      alternates: {
        canonical: productUrl,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Product | FitVibe",
      description: "Product details page",
    };
  }
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
