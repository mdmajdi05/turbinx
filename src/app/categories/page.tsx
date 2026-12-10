import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import { CATEGORIES_EDITORIAL_FAQ } from "@/data/catalogSeo";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { CategoriesPageView } from "@/features/categories";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION = `Browse all ${PRODUCT_CATEGORIES.length} TurbinX industrial system categories (${TOTAL_CATALOG_PRODUCTS} indexed parts) including turbine parts, compressors, valves, automation controls, and instrumentation.`;

export const metadata: Metadata = buildPageMetadata({
  title: "System Categories",
  description: DESCRIPTION,
  path: "/categories",
  keywords: [
    "turbine parts categories",
    "compressor and pump spares",
    "industrial valves and actuators",
    "automation and control modules",
    "industrial instrumentation probes",
  ],
});

export default function CategoriesPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
          ]),
          buildCollectionPageSchema({
            name: "Industrial System Categories",
            description: DESCRIPTION,
            path: "/categories",
            items: PRODUCT_CATEGORIES.map((cat) => ({
              name: cat.title,
              path: `/category/${cat.slug}`,
            })),
          }),
          buildFaqSchema(CATEGORIES_EDITORIAL_FAQ.faqs),
        ]}
      />
      <CategoriesPageView />
    </>
  );
}
