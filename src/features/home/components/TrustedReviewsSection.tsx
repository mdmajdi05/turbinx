"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  QuoteMarkIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { TRUSTED_REVIEWS } = homeData;

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

const CIRCUIT_PATHS = [
  {
    id: "in-left",
    d: "M -48 185 H 0",
    delay: 0.05,
  },
  {
    id: "card1-to-card2",
    d: "M 192 330 V 346 Q 192 360 206 360 H 382 Q 396 360 396 346 V 199 Q 396 185 408 185",
    delay: 0.15,
  },
  {
    id: "card2-to-card3",
    d: "M 792 185 H 795 Q 804 185 804 171 V 24 Q 804 10 818 10 H 994 Q 1008 10 1008 24 V 40",
    delay: 0.35,
  },
  {
    id: "out-right",
    d: "M 1200 185 H 1248",
    delay: 0.5,
  },
] as const;

export function TrustedReviewsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b border-line bg-surface-subtle py-16 lg:py-20"
    >
      {/* Subtle architectural graph grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.035)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-brand" />
            <span>{TRUSTED_REVIEWS.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {TRUSTED_REVIEWS.titlePrefix}{" "}
            <span className="text-brand">{TRUSTED_REVIEWS.titleHighlight}</span>{" "}
            {TRUSTED_REVIEWS.titleSuffix}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-body">
            {TRUSTED_REVIEWS.subtitle}
          </p>

          {/* Rating Summary Pill */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs shadow-2xs">
            <div
              className="flex items-center gap-0.5 text-amber-400"
              aria-label="Rated 4.9 out of 5 stars"
            >
              {STAR_INDICES.map((i) => (
                <StarIcon key={i} className="h-3.5 w-3.5" />
              ))}
            </div>
            <span className="font-bold text-navy">{TRUSTED_REVIEWS.ratingLabel}</span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-muted">{TRUSTED_REVIEWS.ordersLabel}</span>
          </div>
        </div>

        {/* Review Cards Grid with Flowing Emerald Circuit Lines */}
        <div className="relative mt-8 lg:h-[370px]">
          {/* Desktop Flowing Emerald Circuit SVG */}
          <svg
            viewBox="0 0 1200 370"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
          >
            <defs>
              <linearGradient
                id="turbinx-review-circuit"
                x1="0"
                y1="0"
                x2="1200"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0F6B4E" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>

            {CIRCUIT_PATHS.map((path) => (
              <g key={path.id}>
                <path
                  d={path.d}
                  fill="none"
                  stroke="#A7F3D0"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.45"
                />
                <motion.path
                  d={path.d}
                  fill="none"
                  stroke="url(#turbinx-review-circuit)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={
                    prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }
                  }
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : path.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </g>
            ))}
          </svg>

          {/* Glowing Pulse Nodes on Bottom & Top Bridges (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          >
            <span className="absolute top-[360px] left-[24.5%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_12px_4px_rgba(16,185,129,0.55)]" />
            <span className="absolute top-[10px] left-[75.5%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_12px_4px_rgba(16,185,129,0.55)]" />
          </div>

          {/* 3 Review Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRUSTED_REVIEWS.items.map((review, index) => {
              const isFirst = index === 0;
              const isSecond = index === 1;
              const isThird = index === 2;

              return (
                <motion.article
                  key={review.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative flex flex-col rounded-2xl border bg-white p-6 transition duration-200 lg:mt-[40px] lg:h-[290px] ${
                    isFirst
                      ? "border-emerald-300/90 shadow-[0_14px_34px_-12px_rgba(15,107,78,0.16)]"
                      : "border-line shadow-xs hover:border-brand/40 hover:shadow-[0_16px_38px_-14px_rgba(10,25,47,0.12)]"
                  }`}
                >
                  {/* Circuit Anchor Ring Dots (Desktop) */}
                  {isFirst && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-1.5 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-brand bg-white lg:block"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-brand bg-white lg:block"
                      />
                    </>
                  )}
                  {isSecond && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-1.5 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-brand bg-white lg:block"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -right-1.5 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#10B981] bg-white lg:block"
                      />
                    </>
                  )}
                  {isThird && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#10B981] bg-white lg:block"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -right-1.5 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#10B981] bg-white lg:block"
                      />
                    </>
                  )}

                  {/* Top Rating & Quote Mark */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-amber-400"
                      aria-label="5 out of 5 stars"
                    >
                      {STAR_INDICES.map((i) => (
                        <StarIcon key={i} className="h-4 w-4" />
                      ))}
                    </div>
                    <QuoteMarkIcon className="h-5 w-5 text-slate-200" />
                  </div>

                  {/* Verified MPN Pill */}
                  <div className="mt-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200/80 bg-brand-soft/60 px-2.5 py-1 font-mono text-[11px] font-medium text-navy">
                      <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
                      <span>{review.partBadge}</span>
                    </span>
                  </div>

                  {/* Review Quote */}
                  <blockquote className="mt-3 flex-1 text-xs leading-relaxed text-body">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>

                  {/* Reviewer Footer */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/70 pt-3.5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                        {review.authorInitials}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-navy">
                          {review.authorName}
                        </p>
                        <p className="text-[11px] text-muted">
                          {review.authorRole}
                        </p>
                      </div>
                    </div>

                    <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      {review.countryCode}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
