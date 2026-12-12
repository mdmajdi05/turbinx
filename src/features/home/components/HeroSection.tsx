"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  GridCategoriesIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/common/Icons";
import homeData from "@/data/home.json";
const { HERO_CONTENT } = homeData;
import { TOTAL_CATALOG_PRODUCTS } from "@/lib/catalogStats";
import { QuickRfqForm } from "./QuickRfqForm";

interface HeadingToken {
  word: string;
  tone: "navy" | "brand";
  framed?: boolean;
}

const HEADING_DARK_PART = "Precision Gas Turbine & Aircraft";
const HEADING_GREEN_PART = "Spare Parts, Quoted to Specification";

const HEADING_TOKENS: HeadingToken[] = [
  ...HEADING_DARK_PART.split(" ").map((word) => ({
    word,
    tone: "navy" as const,
  })),
  ...HEADING_GREEN_PART.split(" ").map((word) => ({
    word,
    tone: "brand" as const,
    framed: word === "Specification",
  })),
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip border-b border-line/70 bg-gradient-to-b from-white via-[#FAFDFC] to-surface-subtle/50 pt-7 pb-5 sm:pt-9 sm:pb-6 lg:pt-10 lg:pb-6">
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Faint Engineering Turbine Rotor Watermark on Top-Right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none absolute -top-12 -right-12 hidden h-72 w-72 text-emerald-700/[0.06] lg:block"
      >
        <circle cx="130" cy="130" r="112" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="130" cy="130" r="82" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="130" cy="130" r="32" stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = (idx * 360) / 16;
          return (
            <line
              key={idx}
              x1="130"
              y1="48"
              x2="130"
              y2="98"
              stroke="currentColor"
              strokeWidth="1.4"
              transform={`rotate(${angle} 130 130)`}
            />
          );
        })}
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Hero Content Column */}
        <motion.div
          className="max-w-xl lg:col-span-6"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top Dual Technical Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-brand uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>{HERO_CONTENT.badge}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-navy uppercase shadow-2xs">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-brand" />
              <span>Verified OEM Traceability</span>
            </span>
          </div>

          <h1
            aria-label={HERO_CONTENT.headline}
            className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[46px] lg:leading-[1.15]"
          >
            {HEADING_TOKENS.map((token, idx) => (
              <motion.span
                key={`${token.word}-${idx}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        x: -10,
                        clipPath: "inset(0 100% 0 0)",
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                  clipPath: "inset(0 0% 0 0)",
                }}
                transition={{
                  duration: 0.36,
                  delay: prefersReducedMotion ? 0 : 0.22 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative mr-[0.26em] inline-block last:mr-0 ${
                  token.tone === "brand" ? "text-brand" : "text-navy"
                } ${token.framed ? "px-1.5 py-0.5" : ""}`}
              >
                {token.framed && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-brand/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-brand/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-brand/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-brand/45"
                    />
                  </>
                )}
                {token.word}
              </motion.span>
            ))}
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 1 }}
                animate={{ opacity: [1, 0.25, 1, 0] }}
                transition={{
                  duration: 1.25,
                  delay: 0.25,
                  times: [0, 0.35, 0.7, 1],
                  ease: "easeInOut",
                }}
                className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-brand"
              />
            )}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-[17px]">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-8px_rgba(15,107,78,0.45)] transition hover:bg-brand-dark"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-2xs transition hover:border-brand/40 hover:bg-surface-subtle hover:text-brand"
            >
              <GridCategoriesIcon className="h-4 w-4 text-brand" />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </Link>
          </div>

          {/* Proof Row + Industrial Trust Bar */}
          <div className="mt-7 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {HERO_CONTENT.proofs.map((proof) => (
                <div
                  key={proof}
                  className="flex items-center gap-2 text-xs font-medium text-body"
                >
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand" />
                  <span>{proof}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1 font-bold text-navy">
                <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                <span>4.9/5</span>
              </span>
              <span>Trust Rating</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-body">
                1,200+ Verified Industrial Orders
              </span>
              <span aria-hidden="true">·</span>
              <span>{TOTAL_CATALOG_PRODUCTS.toLocaleString("en-US")} Indexed Parts</span>
            </div>
          </div>
        </motion.div>

        {/* Right Quick RFQ Form Column */}
        <motion.div
          className="lg:col-span-5 lg:col-start-8"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <QuickRfqForm />
        </motion.div>
      </div>

      {/* Downward scroll arrow (line + arrowhead, no circle) */}
      <div className="relative z-10 mt-5 flex justify-center lg:mt-6">
        <Link
          href="#about"
          aria-label="Scroll down to About TurbinX section"
          className="inline-flex items-center justify-center p-1 text-brand transition-colors hover:text-brand-dark"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex items-center justify-center"
          >
            <ArrowDownIcon className="h-8 w-5" />
          </motion.span>
        </Link>
      </div>
    </section>
  );
}
