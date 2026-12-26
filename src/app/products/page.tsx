import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/common/JsonLd";
import { CatalogueGridSkeleton } from "@/components/common/RouteSkeletons";
import catalogSeoData from "@/data/catalogSeo.json";
const { PRODUCTS_EDITORIAL_FAQ } = catalogSeoData;
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { FEATURED_PRODUCTS } from "@/lib/products";
import { ProductsPageView } from "@/features/products";
import { queryCatalogProducts } from "@/lib/products";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { buildProductDisplayName } from "@/lib/productSeo";

const DESCRIPTION = `Explore ${TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} verified gas turbine parts, compressors, valves, automation controls, instrumentation, and MRO hardware across ${PRODUCT_CATEGORIES.length} categories from TurbinX.`;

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

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function ProductsPage() {
  const initialCatalog = queryCatalogProducts({ pageSize: 24 });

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
            items: FEATURED_PRODUCTS.slice(0, 24).map((p) => ({
              name: buildProductDisplayName(p),
              path: `/products/${p.id}`,
            })),
          }),
          buildFaqSchema(PRODUCTS_EDITORIAL_FAQ.faqs),
        ]}
      />
      <Suspense fallback={<CatalogueGridSkeleton />}>
        <ProductsPageView initialCatalog={initialCatalog} />
      </Suspense>
    </>
  );
}
