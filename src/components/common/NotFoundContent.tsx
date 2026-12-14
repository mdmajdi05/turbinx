import Link from "next/link";
import {
  ALL_BRAND_CARDS,
  PRODUCT_CATEGORIES,
  getBrandInitials,
} from "@/lib/catalog";
import { getHomepagePreviewProducts } from "@/lib/products";

export function NotFoundContent() {
  const categories = PRODUCT_CATEGORIES.slice(0, 6);
  const brands = ALL_BRAND_CARDS.slice(0, 14);
  const products = getHomepagePreviewProducts().slice(0, 4);

  return (
    <section className="flex-1 bg-surface-subtle px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Hero Diagnostic Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white shadow-lg sm:px-10 lg:px-12 lg:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                MPN Route Diagnostic &bull; Error 404
              </span>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                We Couldn&apos;t Locate That{" "}
                <span className="text-emerald-400">Page or Part Link</span>
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                The URL may have moved or contains a typo. Search directly by
                Manufacturer Part Number (MPN) below, explore our verified
                divisions and OEM brands, or contact our sourcing desk for
                urgent help.
              </p>

              {/* MPN Search Form */}
              <form
                action="/products"
                method="get"
                className="mt-6 flex max-w-lg flex-col gap-2 sm:flex-row"
              >
                <input
                  type="text"
                  name="q"
                  placeholder="Try MPN or keyword (e.g. LM2500, EG10P, 3500)..."
                  className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Find Part
                </button>
              </form>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:bg-slate-100"
                >
                  Browse All Hardware &rarr;
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Sourcing Desk
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition hover:text-white"
                >
                  &larr; Back Home
                </Link>
              </div>
            </div>

            {/* Right Diagnostic Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xs">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                  100% Serial-Verified Stock
                </div>
                <div className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                  404
                </div>
                <div className="mt-2 inline-block rounded-md border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-slate-300">
                  URI Route Unmatched
                </div>
                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Global Turbine &amp; Industrial Dispatch
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Browse Hardware Categories */}
        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-navy">
                Browse Hardware Categories
              </h2>
              <p className="mt-0.5 text-xs text-body">
                Jump directly into our verified industrial equipment divisions.
              </p>
            </div>
            <Link
              href="/categories"
              className="text-xs font-semibold text-brand hover:underline"
            >
              View All Categories &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-line bg-white p-5 transition hover:border-brand hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-xs font-bold text-brand">
                      {getBrandInitials(category.title)}
                    </span>
                    <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-body">
                      Division
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-navy group-hover:text-brand">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-body">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-brand">
                  Explore {category.title} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* OEM Brands We Support */}
        <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-navy">
                OEM Brands We Support
              </h2>
              <p className="mt-0.5 text-xs text-body">
                Select a manufacturer below to browse verified spares and
                popular MPNs.
              </p>
            </div>
            <Link
              href="/brands"
              className="text-xs font-semibold text-brand hover:underline"
            >
              All Brands &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.id}`}
                className="group flex flex-col items-center justify-center rounded-xl border border-line bg-surface-subtle/50 p-3.5 text-center transition hover:border-brand hover:bg-white hover:shadow-xs"
              >
                <span className="text-sm font-bold text-navy group-hover:text-brand">
                  {getBrandInitials(brand.name)}
                </span>
                <span className="mt-1 line-clamp-1 text-xs font-semibold text-navy">
                  {brand.name}
                </span>
                <span className="mt-0.5 line-clamp-1 text-[10px] text-body">
                  {brand.categoryLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular Verified Industrial Spares */}
        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-navy">
                Popular Verified Industrial Spares
              </h2>
              <p className="mt-0.5 text-xs text-body">
                In-stock OEM hardware ready for immediate plant dispatch.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold text-brand hover:underline"
            >
              Browse All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col justify-between rounded-xl border border-line bg-white p-4 transition hover:border-brand hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy">
                      MPN: {product.partNumber}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      {product.availability}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-brand">
                    {product.oem}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold text-navy group-hover:text-brand">
                    {product.title}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[11px] text-body">
                    {product.condition}
                  </span>
                  <span className="text-xs font-semibold text-brand">
                    View Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
