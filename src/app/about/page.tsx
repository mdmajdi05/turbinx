import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import catalogSeoData from "@/data/catalogSeo.json";
const { ABOUT_EDITORIAL_FAQ } = catalogSeoData;
import { AboutPageView } from "@/features/about";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import {
  buildAboutPageSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION = `Learn who we are, what we stand for, why plant operators choose TurbinX, and our verified industrial supply results across ${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} indexed spare parts.`;

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description: DESCRIPTION,
  path: "/about",
  keywords: [
    "about TurbinX",
    "gas turbine spare parts supplier",
    "industrial MRO procurement partner",
    "verified OEM traceability",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
          buildAboutPageSchema(DESCRIPTION),
          buildFaqSchema(ABOUT_EDITORIAL_FAQ.faqs),
        ]}
      />
      <AboutPageView />
    </>
  );
}
