import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { DetailPageSkeleton } from "@/components/common/RouteSkeletons";
import {
  ALL_BRAND_CARDS,
  BRAND_DIRECTORY_GROUPS,
} from "@/data/brands";
import { getBrandPageEditorialFaq } from "@/data/catalogSeo";
import { FEATURED_PRODUCTS } from "@/data/products";
import { BrandDetailView } from "@/features/brands";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { resolveBrandAlias, toSlug } from "@/lib/slugs";

interface ResolvedBrand {
  name: string;
  initial: string;
  partsCountLabel: string;
  groupTitle: string;
  slug: string;
}

const ALL_BRANDS: ResolvedBrand[] = BRAND_DIRECTORY_GROUPS.flatMap((group) =>
  group.brands.map((brand) => ({
    name: brand.name,
    initial: brand.initial,
    partsCountLabel: brand.partsCountLabel,
    groupTitle: group.title,
    slug: toSlug(brand.name),
  })),
);

function findCanonicalBrand(rawSlug: string) {
  const exact = ALL_BRANDS.find((b) => b.slug === rawSlug);
  if (exact) return { brand: exact, isCanonical: true };

  const canonicalSlug = resolveBrandAlias(rawSlug);
  const aliased = ALL_BRANDS.find((b) => b.slug === canonicalSlug);
  if (aliased) return { brand: aliased, isCanonical: false };

  return null;
}

export function generateStaticParams() {
  return ALL_BRANDS.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = findCanonicalBrand(slug);
  if (!resolved) {
    return buildPageMetadata({
      title: "Brand Not Found",
      description: "The requested OEM manufacturer page could not be found.",
      path: `/brands/${slug}`,
      noIndex: true,
    });
  }

  const { brand } = resolved;
  return buildPageMetadata({
    title: `${brand.name} Spare Parts (${brand.partsCountLabel})`,
    description: `Explore ${brand.name} spare parts (${brand.partsCountLabel}) under ${brand.groupTitle} from TurbinX. Request a quote by part number.`,
    path: `/brands/${brand.slug}`,
    keywords: [
      brand.name,
      `${brand.name} spare parts`,
      `${brand.name} OEM parts`,
      brand.groupTitle,
    ],
  });
}

async function BrandDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = findCanonicalBrand(slug);

  if (!resolved) {
    notFound();
  }

  if (!resolved.isCanonical) {
    permanentRedirect(`/brands/${resolved.brand.slug}`);
  }

  const { brand } = resolved;

  const featuredBrand = ALL_BRAND_CARDS.find(
    (card) => card.id === brand.slug || toSlug(card.name) === brand.slug,
  );

  const brandProducts = FEATURED_PRODUCTS.filter(
    (p) => p.oem.toLowerCase() === brand.name.toLowerCase(),
  );
  const hasIndexedProducts = brandProducts.length > 0;
  const brandDescription =
    featuredBrand?.description ??
    `Genuine OEM and aftermarket ${brand.name} spare parts under ${brand.groupTitle}.`;

  const editorialFaq = getBrandPageEditorialFaq({
    brandName: brand.name,
    groupTitle: brand.groupTitle,
    partsCountLabel: brand.partsCountLabel,
    verifiedMpns: brandProducts.map((p) => p.partNumber),
    brandDescription,
  });

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brands", path: "/brands" },
            { name: brand.name, path: `/brands/${brand.slug}` },
          ]),
          buildCollectionPageSchema({
            name: `${brand.name} Spare Parts`,
            description: brandDescription,
            path: `/brands/${brand.slug}`,
            items: brandProducts.map((p) => ({
              name: `${p.oem} ${p.partNumber} ${p.title}`,
              path: `/products/${p.id}`,
            })),
          }),
          buildFaqSchema(editorialFaq.faqs),
        ]}
      />
      <BrandDetailView
        brandName={brand.name}
        brandInitial={brand.initial}
        partsCountLabel={brand.partsCountLabel}
        groupTitle={brand.groupTitle}
        featuredBrand={featuredBrand}
        hasIndexedProducts={hasIndexedProducts}
        editorialFaq={editorialFaq}
      />
    </>
  );
}

export default function BrandSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <BrandDetailContent params={params} />
    </Suspense>
  );
}
