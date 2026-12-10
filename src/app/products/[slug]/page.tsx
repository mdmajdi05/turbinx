import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { DetailPageSkeleton } from "@/components/common/RouteSkeletons";
import { getProductPageEditorialFaq } from "@/data/catalogSeo";
import { FEATURED_PRODUCTS } from "@/data/products";
import { ProductDetailView } from "@/features/products";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { toSlug } from "@/lib/slugs";

function findCanonicalProduct(rawSlug: string) {
  const exact = FEATURED_PRODUCTS.find((p) => p.id === rawSlug);
  if (exact) return { product: exact, isCanonical: true };

  const normalized = toSlug(decodeURIComponent(rawSlug));
  const byIdNormalized = FEATURED_PRODUCTS.find((p) => p.id === normalized);
  if (byIdNormalized) return { product: byIdNormalized, isCanonical: false };

  const byMpn = FEATURED_PRODUCTS.find(
    (p) => toSlug(p.partNumber) === normalized,
  );
  if (byMpn) return { product: byMpn, isCanonical: false };

  return null;
}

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
  const resolved = findCanonicalProduct(slug);
  if (!resolved) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "The requested spare part listing could not be found.",
      path: `/products/${slug}`,
      noIndex: true,
    });
  }

  const { product } = resolved;
  return buildPageMetadata({
    title: `${product.oem} ${product.partNumber} ${product.title}`,
    description: product.summary,
    path: `/products/${product.id}`,
    image: product.image,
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
  const resolved = findCanonicalProduct(slug);

  if (!resolved) {
    notFound();
  }

  if (!resolved.isCanonical) {
    permanentRedirect(`/products/${resolved.product.id}`);
  }

  const { product } = resolved;
  const relatedProducts = FEATURED_PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug,
  ).slice(0, 3);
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
              name: `${product.oem} ${product.partNumber}`,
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
