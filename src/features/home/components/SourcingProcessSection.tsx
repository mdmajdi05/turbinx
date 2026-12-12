"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { SOURCING_PROCESS } = homeData;

const PIPE_PATHS = [
  {
    id: "pipe-1-2",
    d: "M 141 228 V 252 Q 141 266 155 266 H 280 Q 294 266 294 252 V 44 Q 294 30 308 30 H 433 Q 447 30 447 44 V 76",
    delay: 0.15,
  },
  {
    id: "pipe-2-3",
    d: "M 447 284 V 298 Q 447 312 461 312 H 586 Q 600 312 600 298 V 166 Q 600 152 612 152",
    delay: 0.35,
  },
  {
    id: "pipe-3-4",
    d: "M 753 228 V 258 Q 753 272 767 272 H 892 Q 906 272 906 258 V 44 Q 906 30 920 30 H 1045 Q 1059 30 1059 44 V 76",
    delay: 0.55,
  },
] as const;

export function SourcingProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-line bg-white py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle architectural graph grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.045)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_65%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{SOURCING_PROCESS.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {SOURCING_PROCESS.titlePrefix}{" "}
              <span className="text-brand">{SOURCING_PROCESS.titleHighlight}</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-body sm:text-[15px]">
              {SOURCING_PROCESS.subtitle}
            </p>
          </div>

          <Link
            href="#quick-rfq"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-brand-dark"
          >
            <span>Start an Enquiry</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Staggered 4-Step Workflow with Flowing Connector Pipes */}
        <div className="relative mt-10 lg:h-[330px]">
          {/* Desktop Flowing Connector SVG */}
          <svg
            viewBox="0 0 1200 330"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          >
            <defs>
              <linearGradient
                id="turbinx-flow-grad"
                x1="0"
                y1="0"
                x2="1200"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0D5C43" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>

            {PIPE_PATHS.map((pipe) => (
              <g key={pipe.id}>
                {/* Subtle soft glow track */}
                <path
                  d={pipe.d}
                  fill="none"
                  stroke="#D1FAE5"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.7"
                />
                {/* Main animated emerald flow pipe */}
                <motion.path
                  d={pipe.d}
                  fill="none"
                  stroke="url(#turbinx-flow-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : pipe.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </g>
            ))}
          </svg>

          {/* Pipe Directional Arrow Badges (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          >
            {/* Arrow between Step 1 & 2 on top bridge (x=370/1200=30.83%, y=30px) */}
            <span className="absolute top-[20px] left-[30.83%] inline-flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#0F7656] text-white shadow-xs">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </span>

            {/* Upward arrow between Step 2 & 3 in vertical gap (x=600/1200=50%, y=230px) */}
            <span className="absolute top-[222px] left-1/2 inline-flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 10 8 5.5 12.5 10" />
              </svg>
            </span>

            {/* Arrow between Step 3 & 4 on bottom bridge (x=830/1200=69.16%, y=272px) */}
            <span className="absolute top-[262px] left-[69.16%] inline-flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </span>
          </div>

          {/* 4 Staggered Step Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {SOURCING_PROCESS.steps.map((step, index) => {
              const isLower = index % 2 === 1;
              const hasBottomAnchor = index === 0 || index === 2;
              const hasTopAnchor = index === 1 || index === 3;

              return (
                <motion.article
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative flex flex-col rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-[0_14px_34px_-14px_rgba(10,25,47,0.11)] transition-all duration-200 hover:border-brand/50 hover:shadow-[0_18px_40px_-14px_rgba(15,107,78,0.18)] lg:h-[208px] ${
                    isLower ? "lg:mt-[76px]" : "lg:mt-[20px]"
                  }`}
                >
                  {/* Top Anchor Dot (Steps 02 & 04) */}
                  {hasTopAnchor && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 left-1/2 hidden h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-[#10B981] bg-white shadow-xs lg:flex"
                    />
                  )}

                  {/* Bottom Anchor Dot (Steps 01 & 03) */}
                  {hasBottomAnchor && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 hidden h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-brand bg-white shadow-xs lg:flex"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-xs font-extrabold text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
                      {step.number}
                    </span>
                    <span className="text-[11px] font-bold tracking-widest text-muted uppercase">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[15px] font-bold text-navy">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-body">
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
