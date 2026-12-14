import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";
import blogData from "@/data/blog.json";
const { BLOG_POSTS } = blogData;
import { BRAND_DIRECTORY_GROUPS, TOTAL_DIRECTORY_BRANDS_COUNT } from "@/lib/catalog";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { FEATURED_PRODUCTS } from "@/lib/products";
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { toSlug, CATEGORY_SLUG_ALIASES } from "@/lib/slugs";

const CORE_PAGES = [
  { label: "Home & Quick Part Number RFQ", href: "/" },
  { label: "Products Catalogue", href: "/products" },
  { label: "System Categories Index", href: "/categories" },
  { label: "Supported OEM Brands Directory", href: "/brands" },
  { label: "About TurbinX", href: "/about" },
  { label: "Engineering & Procurement Blog", href: "/blog" },
  { label: "Contact Technical Sourcing Desk", href: "/contact" },
  { label: "XML Sitemap Index", href: "/sitemap.xml" },
  { label: "LLM Crawler Guide (llms.txt)", href: "/llms.txt" },
] as const;

export function HtmlSitemapView() {
  const categorySlugs = new Set(
    PRODUCT_CATEGORIES.map((category) => category.slug),
  );
  const seenSubcategorySlugs = new Set<string>();
  return (
    <section className="bg-surface-subtle py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-line pb-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy">HTML Sitemap</span>
          </nav>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            TurbinX Site Directory &amp;{" "}
            <span className="text-brand">HTML Sitemap</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-body">
            Complete structured index of core pages,{" "}
            {PRODUCT_CATEGORIES.length} industrial system categories,{" "}
            {TOTAL_DIRECTORY_BRANDS_COUNT} OEM manufacturers,{" "}
            {BLOG_POSTS.length} technical guides, and{" "}
            {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} listed spare parts.
          </p>
        </div>

        {/* Core Pages & System Categories */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs lg:col-span-4">
            <h2 className="border-b border-line pb-3 text-base font-bold text-navy">
              Core Site Pages ({CORE_PAGES.length})
            </h2>
            <ul className="mt-4 space-y-2.5">
              {CORE_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-body transition hover:text-brand"
                  >
                    <ArrowRightIcon className="h-3.5 w-3.5 text-brand" />
                    <span>{page.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-2xs lg:col-span-8">
            <h2 className="border-b border-line pb-3 text-base font-bold text-navy">
              System Categories ({PRODUCT_CATEGORIES.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCT_CATEGORIES.map((category) => (
                <div key={category.id}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy transition hover:text-brand"
                  >
                    <span>{category.title}</span>
                    <span className="text-[11px] font-semibold text-brand">
                      ({category.partsCountLabel.toLowerCase()})
                    </span>
                  </Link>
                  <ul className="mt-2 space-y-1 pl-2 text-xs text-muted">
                    {category.subcategories.map((sub) => {
                      const subSlug = toSlug(sub);
                      if (
                        seenSubcategorySlugs.has(subSlug) ||
                        categorySlugs.has(subSlug) ||
                        Object.prototype.hasOwnProperty.call(
                          CATEGORY_SLUG_ALIASES,
                          subSlug,
                        )
                      ) {
                        return null;
                      }
                      seenSubcategorySlugs.add(subSlug);
                      return (
                        <li key={sub}>
                          <Link
                            href={`/category/${subSlug}`}
                            className="transition hover:text-navy"
                          >
                            {sub}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All OEM Brands */}
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-2xs">
          <h2 className="border-b border-line pb-3 text-base font-bold text-navy">
            OEM Manufacturers ({TOTAL_DIRECTORY_BRANDS_COUNT})
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_DIRECTORY_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-xs font-bold tracking-wider text-brand uppercase">
                  {group.title}
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {group.brands.map((brand) => (
                    <li key={brand.name}>
                      <Link
                        href={`/brands/${toSlug(brand.name)}`}
                        className="flex items-center justify-between text-xs font-medium text-navy transition hover:text-brand"
                      >
                        <span>{brand.name}</span>
                        <span className="text-muted">{brand.partsCountLabel}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Guides */}
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-2xs">
          <h2 className="border-b border-line pb-3 text-base font-bold text-navy">
            Engineering &amp; Procurement Guides ({BLOG_POSTS.length})
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-xl border border-line/70 bg-surface-subtle/50 p-3.5 transition hover:border-brand/40 hover:bg-white"
                >
                  <span className="text-[11px] font-bold text-brand uppercase">
                    {post.category}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-navy group-hover:text-brand">
                    {post.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Indexed Spare Parts */}
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-2xs">
          <h2 className="border-b border-line pb-3 text-base font-bold text-navy">
            Featured Spare Parts Highlights ({FEATURED_PRODUCTS.length} of{" "}
            {TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} Indexed)
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PRODUCTS.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg py-1 text-xs text-body transition hover:text-brand"
                >
                  <span className="truncate font-medium text-navy">
                    {product.oem} · {product.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted">
                    {product.partNumber}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
