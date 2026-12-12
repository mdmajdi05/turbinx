"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockFastIcon,
  SearchIcon,
} from "@/components/common/Icons";
import blogData from "@/data/blog.json";
const { BLOG_CATEGORIES, BLOG_POSTS } = blogData;

export function BlogListView() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Articles");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch =
        selectedCategory === "All Articles" ||
        post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;

      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.referencedMpns.some((m) => m.label.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const showSpotlight =
    selectedCategory === "All Articles" && query.trim() === "";
  const spotlightPost = showSpotlight
    ? (filteredPosts.find((p) => p.featured) ?? filteredPosts[0])
    : null;
  const gridPosts = spotlightPost
    ? filteredPosts.filter((p) => p.slug !== spotlightPost.slug)
    : filteredPosts;

  return (
    <div className="bg-page">
      {/* Header Banner */}
      <section className="relative overflow-x-clip border-b border-line bg-gradient-to-b from-surface-subtle to-white py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_30%,#000_55%,transparent_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.div
              className="max-w-2xl"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
                <Link href="/" className="transition hover:text-brand">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-navy">Blog</span>
              </nav>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-brand uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                <span>ENGINEERING &amp; SOURCING INSIGHTS</span>
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Technical Briefs &amp;{" "}
                <span className="text-brand">Procurement Guides</span>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                Practical guidance on gas turbine outage planning, obsolete
                Speedtronic &amp; Bently Nevada control spares, condition grading,
                and verified OEM supply.
              </p>
            </motion.div>

            {/* Search Input */}
            <motion.div
              className="w-full max-w-sm"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <label htmlFor="blog-search" className="sr-only">
                Search technical articles
              </label>
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search guides, MPNs (LM2500, 3500)..."
                  className="w-full rounded-xl border border-line bg-white py-2.5 pr-4 pl-10 text-sm text-navy shadow-2xs placeholder:text-slate-400 focus:border-brand focus:outline-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "text-white"
                      : "border border-line bg-white text-navy hover:border-brand/40 hover:text-brand"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-brand shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Spotlight Card */}
          {spotlightPost && (
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group mb-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_50px_-18px_rgba(10,25,47,0.14)] lg:grid-cols-12"
            >
              <Link
                href={`/blog/${spotlightPost.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
              >
                <Image
                  src={spotlightPost.image}
                  alt={spotlightPost.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                  Featured Brief
                </span>
              </Link>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="rounded-full border border-emerald-200 bg-brand-soft px-3 py-1 text-[11px] font-bold text-brand">
                      {spotlightPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="h-3.5 w-3.5 text-brand" />
                      <span>{spotlightPost.publishedAt}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClockFastIcon className="h-3.5 w-3.5 text-brand" />
                      <span>{spotlightPost.readTime}</span>
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy transition group-hover:text-brand sm:text-3xl">
                    <Link href={`/blog/${spotlightPost.slug}`}>
                      {spotlightPost.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                    {spotlightPost.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {spotlightPost.referencedMpns.map((mpn) => (
                      <span
                        key={mpn.label}
                        className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-semibold text-navy"
                      >
                        {mpn.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                  <div>
                    <p className="text-xs font-bold text-navy">
                      {spotlightPost.author}
                    </p>
                    <p className="text-[11px] text-muted">
                      {spotlightPost.authorRole}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${spotlightPost.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-dark"
                  >
                    <span>Read Technical Brief</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}

          {/* Articles Grid */}
          {gridPosts.length === 0 ? (
            <div className="rounded-2xl border border-line bg-white p-12 text-center">
              <p className="text-sm font-semibold text-navy">
                No technical briefs matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Articles");
                  setQuery("");
                }}
                className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {gridPosts.map((post, idx) => (
                  <motion.article
                    key={post.slug}
                    layout
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 18, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xs transition-colors hover:border-brand/45 hover:shadow-[0_18px_40px_-14px_rgba(10,25,47,0.14)]"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100"
                    >
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                        {post.category}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-3 text-[11px] font-medium text-muted">
                          <span className="inline-flex items-center gap-1">
                            <CalendarIcon className="h-3.5 w-3.5 text-brand" />
                            <span>{post.publishedAt}</span>
                          </span>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>

                        <h2 className="mt-2.5 text-lg font-bold leading-snug text-navy transition group-hover:text-brand">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>

                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-body sm:text-sm">
                          {post.excerpt}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {post.referencedMpns.slice(0, 3).map((mpn) => (
                            <span
                              key={mpn.label}
                              className="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-navy"
                            >
                              {mpn.label}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-line/80 pt-3.5">
                        <span className="text-[11px] font-medium text-muted">
                          {post.authorRole}
                        </span>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand transition group-hover:translate-x-0.5 hover:text-brand-dark"
                        >
                          <span>Read Article</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Bottom Contact / Technical Desk Callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-bold text-white sm:text-xl">
                Need part verification for an upcoming turbine turnaround?
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Share your equipment frame, part numbers, or outage BOM with our
                technical sourcing desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                <span>Contact Sourcing Desk</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <span>Browse Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
