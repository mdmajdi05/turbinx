import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { DetailPageSkeleton } from "@/components/common/RouteSkeletons";
import { getProductPageEditorialFaq } from "@/lib/catalog";
import {
  FEATURED_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { ProductDetailView } from "@/features/products";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildProductMetaDescription,
  buildProductMetaTitle,
  buildSubcategoryHref,
} from "@/lib/productSeo";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({
    slug: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getProductBySlug(slug);
  if (!resolved) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "The requested spare part listing could not be found.",
      path: `/products/${slug}`,
      noIndex: true,
    });
  }

  const { product } = resolved;
  const description = buildProductMetaDescription(product);
  return buildPageMetadata({
    title: buildProductMetaTitle(product),
    description,
    path: `/products/${product.id}`,
    image: product.image ?? undefined,
    keywords: [
      product.partNumber,
      `${product.oem} ${product.partNumber}`,
      product.title,
      product.category,
      product.subcategory,
      `${product.oem} spare parts`,
    ],
  });
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = getProductBySlug(slug);

  if (!resolved) {
    notFound();
  }

  if (!resolved.isCanonical) {
    permanentRedirect(`/products/${resolved.product.id}`);
  }

  const { product } = resolved;
  const relatedProducts = getRelatedProducts(product, 3);
  const editorialFaq = getProductPageEditorialFaq(product);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.category, path: `/category/${product.categorySlug}` },
            {
              name: product.subcategory,
              path: buildSubcategoryHref(product.subcategory),
            },
            {
              name: product.partNumber,
              path: `/products/${product.id}`,
            },
          ]),
          buildProductSchema(product),
          buildFaqSchema(editorialFaq.faqs),
        ]}
      />
      <ProductDetailView
        product={product}
        relatedProducts={relatedProducts}
        editorialFaq={editorialFaq}
      />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
