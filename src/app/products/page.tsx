import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/common/JsonLd";
import { CatalogueGridSkeleton } from "@/components/common/RouteSkeletons";
import { PRODUCTS_EDITORIAL_FAQ } from "@/data/catalogSeo";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { FEATURED_PRODUCTS } from "@/data/products";
import { ProductsPageView } from "@/features/products";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION = `Explore ${TOTAL_CATALOG_PRODUCTS} verified gas turbine parts, compressors, valves, automation controls, instrumentation, and MRO hardware across ${PRODUCT_CATEGORIES.length} categories from TurbinX.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Products Catalogue",
  description: DESCRIPTION,
  path: "/products",
  keywords: [
    "industrial spare parts catalogue",
    "gas turbine spare parts list",
    "GE gas turbine components",
    "ABB control modules",
    "Bently Nevada 3500",
    "request OEM part quote",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          buildCollectionPageSchema({
            name: "Industrial Spare Products Catalogue",
            description: DESCRIPTION,
            path: "/products",
            items: FEATURED_PRODUCTS.map((p) => ({
              name: `${p.oem} ${p.partNumber} ${p.title}`,
              path: `/products/${p.id}`,
            })),
          }),
          buildFaqSchema(PRODUCTS_EDITORIAL_FAQ.faqs),
        ]}
      />
      <Suspense fallback={<CatalogueGridSkeleton />}>
        <ProductsPageView />
      </Suspense>
    </>
  );
}
