import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { CatalogueGridSkeleton } from "@/components/common/RouteSkeletons";
import { getCategoryPageEditorialFaq } from "@/lib/catalog";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { ProductsPageView } from "@/features/products";
import { queryCatalogProducts } from "@/lib/products";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildCategoryMetaDescription,
  buildCategoryMetaTitle,
  buildProductDisplayName,
  buildSubcategoryMetaDescription,
  buildSubcategoryMetaTitle,
} from "@/lib/productSeo";
import { resolveCategoryAlias, toSlug } from "@/lib/slugs";

function resolveCategorySlug(rawSlug: string) {
  const canonicalSlug = resolveCategoryAlias(rawSlug);
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === canonicalSlug);
  if (category) {
    return {
      kind: "category" as const,
      category,
      canonicalSlug: category.slug,
      isCanonical: rawSlug === category.slug,
    };
  }

  const matchingParents = PRODUCT_CATEGORIES.filter((c) =>
    c.subcategories.some((sub) => toSlug(sub) === canonicalSlug),
  );

  if (matchingParents.length > 0) {
    const subName = matchingParents[0].subcategories.find(
      (sub) => toSlug(sub) === canonicalSlug,
    );
    if (subName) {
      const subSlug = toSlug(subName);
      return {
        kind: "subcategory" as const,
        subName,
        canonicalSlug: subSlug,
        isCanonical: rawSlug === subSlug,
        parentCategory:
          matchingParents.length === 1 ? matchingParents[0] : undefined,
      };
    }
  }

  return null;
}

export function generateStaticParams() {
  const categorySlugs = PRODUCT_CATEGORIES.map((category) => category.slug);
  const subSlugs = PRODUCT_CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => toSlug(sub)),
  );
  const uniqueSlugs = Array.from(new Set([...categorySlugs, ...subSlugs]));
  return uniqueSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveCategorySlug(slug);

  if (!resolved) {
    return buildPageMetadata({
      title: "Category Not Found",
      description:
        "The requested industrial spare parts category could not be found.",
      path: `/category/${slug}`,
      noIndex: true,
    });
  }

  if (resolved.kind === "category") {
    return buildPageMetadata({
      title: buildCategoryMetaTitle(resolved.category),
      description: buildCategoryMetaDescription(resolved.category),
      path: `/category/${resolved.category.slug}`,
      image: resolved.category.image,
      keywords: [
        resolved.category.title,
        ...resolved.category.keywords,
        ...resolved.category.featuredBrands,
      ],
    });
  }

  return buildPageMetadata({
    title: buildSubcategoryMetaTitle(resolved.subName),
    description: buildSubcategoryMetaDescription(
      resolved.subName,
      resolved.parentCategory,
    ),
    path: `/category/${resolved.canonicalSlug}`,
    image: resolved.parentCategory?.image,
    keywords: [
      resolved.subName,
      `${resolved.subName} spare parts`,
      ...(resolved.parentCategory ? [resolved.parentCategory.title] : []),
    ],
  });
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveCategorySlug(slug);

  if (!resolved) {
    notFound();
  }

  if (!resolved.isCanonical) {
    permanentRedirect(`/category/${resolved.canonicalSlug}`);
  }

  if (resolved.kind === "category") {
    const initialCatalog = queryCatalogProducts({
      categorySlug: resolved.category.slug,
      pageSize: 24,
    });
    const editorialFaq = getCategoryPageEditorialFaq({
      categoryTitle: resolved.category.title,
      description: resolved.category.description,
      subcategories: resolved.category.subcategories,
      featuredBrands: resolved.category.featuredBrands,
      partsCountLabel: resolved.category.partsCountLabel,
    });

    return (
      <>
        <JsonLd
          data={[
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Categories", path: "/categories" },
              {
                name: resolved.category.title,
                path: `/category/${resolved.category.slug}`,
              },
            ]),
            buildCollectionPageSchema({
              name: `${resolved.category.title} Spare Parts`,
              description: resolved.category.description,
              path: `/category/${resolved.category.slug}`,
              items: initialCatalog.items.map((p) => ({
                name: buildProductDisplayName(p),
                path: `/products/${p.id}`,
              })),
            }),
            buildFaqSchema(editorialFaq.faqs),
          ]}
        />
        <ProductsPageView
          key={resolved.category.slug}
          initialCatalog={initialCatalog}
          initialCategorySlug={resolved.category.slug}
          headingPrefix={resolved.category.title}
          headingHighlight={resolved.category.partsCountLabel}
          subtitle={resolved.category.description}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Categories", href: "/categories" },
            { label: resolved.category.title },
          ]}
          editorialFaq={editorialFaq}
        />
      </>
    );
  }

  const initialCatalog = queryCatalogProducts({
    categorySlug: resolved.parentCategory?.slug ?? "all",
    subcategory: resolved.subName,
    pageSize: 24,
  });
  const editorialFaq = getCategoryPageEditorialFaq({
    categoryTitle: resolved.subName,
    description: `Filtered ${resolved.subName} spare parts across our industrial catalogue${resolved.parentCategory ? ` under ${resolved.parentCategory.title}` : ""}.`,
    subcategories: resolved.parentCategory
      ? resolved.parentCategory.subcategories
      : [resolved.subName],
    featuredBrands: resolved.parentCategory
      ? resolved.parentCategory.featuredBrands
      : Array.from(new Set(initialCatalog.items.map((p) => p.oem))),
    partsCountLabel: `${initialCatalog.totalMatches.toLocaleString("en-US")} LISTED`,
  });

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(
            resolved.parentCategory
              ? [
                  { name: "Home", path: "/" },
                  { name: "Categories", path: "/categories" },
                  {
                    name: resolved.parentCategory.title,
                    path: `/category/${resolved.parentCategory.slug}`,
                  },
                  {
                    name: resolved.subName,
                    path: `/category/${resolved.canonicalSlug}`,
                  },
                ]
              : [
                  { name: "Home", path: "/" },
                  { name: "Categories", path: "/categories" },
                  {
                    name: resolved.subName,
                    path: `/category/${resolved.canonicalSlug}`,
                  },
                ],
          ),
          buildCollectionPageSchema({
            name: `${resolved.subName} Spare Parts`,
            description: `Filtered ${resolved.subName} spare parts across our industrial catalogue.`,
            path: `/category/${resolved.canonicalSlug}`,
            items: initialCatalog.items.map((p) => ({
              name: buildProductDisplayName(p),
              path: `/products/${p.id}`,
            })),
          }),
          buildFaqSchema(editorialFaq.faqs),
        ]}
      />
      <ProductsPageView
        key={resolved.canonicalSlug}
        initialCatalog={initialCatalog}
        initialCategorySlug={resolved.parentCategory?.slug ?? "all"}
        initialSubcategory={resolved.subName}
        headingPrefix={resolved.subName}
        headingHighlight={
          resolved.parentCategory
            ? resolved.parentCategory.title
            : "Spare Parts"
        }
        subtitle={`Filtered ${resolved.subName} spare parts across our industrial catalogue. Request a quote by OEM part number or equipment frame.`}
        breadcrumbs={
          resolved.parentCategory
            ? [
                { label: "Home", href: "/" },
                { label: "Categories", href: "/categories" },
                {
                  label: resolved.parentCategory.title,
                  href: `/category/${resolved.parentCategory.slug}`,
                },
                { label: resolved.subName },
              ]
            : [
                { label: "Home", href: "/" },
                { label: "Categories", href: "/categories" },
                { label: resolved.subName },
              ]
        }
        editorialFaq={editorialFaq}
      />
    </>
  );
}

export default function CategorySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CatalogueGridSkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
