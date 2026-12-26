import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import { ALL_BRAND_CARDS, TOTAL_DIRECTORY_BRANDS_COUNT } from "@/lib/catalog";
import catalogSeoData from "@/data/catalogSeo.json";
const { BRANDS_EDITORIAL_FAQ } = catalogSeoData;
import { BrandsPageView } from "@/features/brands";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION = `Browse ${TOTAL_DIRECTORY_BRANDS_COUNT} industrial OEM manufacturers supported by TurbinX including GE, Pratt & Whitney, Siemens, ABB, Honeywell, Flender, Woodward, and Atlas Copco.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Brands & OEM Manufacturers",
  description: DESCRIPTION,
  path: "/brands",
  keywords: [
    "GE gas turbine OEM parts",
    "Pratt and Whitney turbine spares",
    "Siemens engine assemblies",
    "ABB automation parts",
    "Flender gearboxes",
    "Woodward actuators",
  ],
});

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function BrandsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brands", path: "/brands" },
          ]),
          buildCollectionPageSchema({
            name: "Supported OEM Brands & Manufacturers",
            description: DESCRIPTION,
            path: "/brands",
            items: ALL_BRAND_CARDS.map((b) => ({
              name: b.name,
              path: `/brands/${b.id}`,
            })),
          }),
          buildFaqSchema(BRANDS_EDITORIAL_FAQ.faqs),
        ]}
      />
      <BrandsPageView />
    </>
  );
}
