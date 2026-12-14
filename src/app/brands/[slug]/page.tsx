import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { DetailPageSkeleton } from "@/components/common/RouteSkeletons";
import {
  ALL_BRAND_CARDS,
  BRAND_DIRECTORY_GROUPS,
  COMPANY_BRAND_RECORDS,
} from "@/lib/catalog";
import { getBrandPageEditorialFaq } from "@/lib/catalog";
import { BrandDetailView } from "@/features/brands";
import { queryCatalogProducts } from "@/lib/products";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBrandMetaDescription,
  buildProductDisplayName,
} from "@/lib/productSeo";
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
  const record = COMPANY_BRAND_RECORDS.find((item) => item.slug === brand.slug);
  return buildPageMetadata({
    title: `${brand.name} Spare Parts & OEM Components`,
    description: buildBrandMetaDescription({
      brandName: brand.name,
      partsCountLabel: brand.partsCountLabel,
      groupTitle: brand.groupTitle,
      categories: record?.categories,
    }),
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

  const brandCatalog = queryCatalogProducts({
    oem: brand.name,
    pageSize: 24,
  });
  const hasIndexedProducts = brandCatalog.totalMatches > 0;
  const brandDescription =
    featuredBrand?.description ??
    `Genuine OEM and aftermarket ${brand.name} spare parts under ${brand.groupTitle}.`;

  const editorialFaq = getBrandPageEditorialFaq({
    brandName: brand.name,
    groupTitle: brand.groupTitle,
    partsCountLabel: brand.partsCountLabel,
    verifiedMpns:
      featuredBrand?.verifiedMpns ??
      brandCatalog.items.slice(0, 4).map((p) => p.partNumber),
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
            items: brandCatalog.items.map((p) => ({
              name: buildProductDisplayName(p),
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
        initialCatalog={brandCatalog}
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
