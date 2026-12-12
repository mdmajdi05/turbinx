import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import homeData from "@/data/home.json";
const { PROCUREMENT_FAQS } = homeData;
import { getHomepagePreviewProducts } from "@/lib/products";
import { HomePageView } from "@/features/home/components/HomePageView";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { buildPageMetadata, ROOT_DESCRIPTION, ROOT_KEYWORDS } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TurbinX | Gas Turbine & Industrial Spare Parts Supply",
  absoluteTitle: true,
  description: ROOT_DESCRIPTION,
  path: "/",
  keywords: ROOT_KEYWORDS,
});

export default function HomePage() {
  const featuredProducts = getHomepagePreviewProducts();

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
          buildFaqSchema(PROCUREMENT_FAQS),
        ]}
      />
      <HomePageView featuredProducts={featuredProducts} />
    </>
  );
}
