"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockFastIcon,
  ShieldCheckIcon,
} from "@/components/common/Icons";
import type { BlogPostItem } from "@/data/blog";

interface BlogDetailViewProps {
  post: BlogPostItem;
  relatedPosts: BlogPostItem[];
}

export function BlogDetailView({ post, relatedPosts }: BlogDetailViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <article className="bg-surface-subtle pb-16">
      {/* Sticky Reading Progress Indicator */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-50 h-1 origin-left bg-brand"
          aria-hidden="true"
        />
      )}

      {/* Article Hero Header */}
      <header className="border-b border-line bg-white pt-8 pb-10 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="transition hover:text-brand">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="line-clamp-1 text-navy">{post.title}</span>
          </nav>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
              <span className="rounded-full border border-emerald-200 bg-brand-soft px-3 py-1 text-[11px] font-bold text-brand">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5 text-brand" />
                <span>{post.publishedAt}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockFastIcon className="h-3.5 w-3.5 text-brand" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:leading-[1.15]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-5 flex items-center gap-3 text-xs">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy font-bold text-white">
                TX
              </span>
              <div>
                <p className="font-bold text-navy">{post.author}</p>
                <p className="text-muted">{post.authorRole}</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Photo */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-line bg-slate-100 shadow-[0_22px_55px_-16px_rgba(10,25,47,0.16)] sm:aspect-[21/9]"
          >
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </header>

      {/* Main Article Body + Technical Sidebar */}
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Article Content */}
        <div className="space-y-8 lg:col-span-8">
          {/* Key Takeaways Box */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-2xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brand uppercase">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>Engineering &amp; Procurement Takeaways</span>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {post.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-navy"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Article Sections */}
          <div className="space-y-8 rounded-2xl border border-line bg-white p-6 shadow-2xs sm:p-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-body sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 rounded-xl border border-line bg-surface-subtle p-4">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm text-navy"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="rounded-xl border-l-4 border-brand bg-brand-soft/60 px-4 py-3 text-xs leading-relaxed font-medium text-navy sm:text-sm">
                    {section.callout}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Right Sticky Technical References Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Referenced OEM Part Numbers */}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-2xs">
              <h2 className="text-xs font-bold tracking-wider text-muted uppercase">
                Referenced Part Numbers
              </h2>
              <p className="mt-1 text-xs text-body">
                Inspect matching catalogue parts or category listings:
              </p>
              <div className="mt-4 space-y-2">
                {post.referencedMpns.map((mpn) => {
                  const href = mpn.productSlug
                    ? `/products/${mpn.productSlug}`
                    : `/category/${mpn.categorySlug}`;
                  return (
                    <Link
                      key={mpn.label}
                      href={href}
                      className="flex items-center justify-between rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 font-mono text-xs font-semibold text-navy transition hover:border-brand/50 hover:bg-brand-soft/50 hover:text-brand"
                    >
                      <span>{mpn.label}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Direct Quote CTA Card */}
            <div className="rounded-2xl bg-navy p-6 text-white shadow-sm">
              <p className="text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                TurbinX Sourcing Desk
              </p>
              <h3 className="mt-2 text-lg font-bold text-white">
                Need pricing or lead time on these spares?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Submit a part number or drawing to receive OEM and verified
                aftermarket availability.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
                >
                  <span>Contact Sourcing Desk</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/#quick-rfq"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  <span>Quick Part Number RFQ</span>
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Technical Briefs */}
      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-14 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h2 className="text-xl font-bold text-navy">
              Related Technical Briefs
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand-dark"
            >
              <span>All Articles</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <motion.article
                key={related.slug}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xs transition hover:border-brand/45"
              >
                <Link
                  href={`/blog/${related.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100"
                >
                  <Image
                    src={related.image}
                    alt={related.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-brand uppercase">
                      {related.category}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-navy transition group-hover:text-brand">
                      <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                    </h3>
                  </div>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand"
                  >
                    <span>Read Brief</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
