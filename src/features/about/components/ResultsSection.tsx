"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/common/Icons";
import aboutData from "@/data/about.json";
const { RESULTS_CONTENT } = aboutData;

function AnimatedMetricValue({
  target,
  decimals = 0,
  suffix,
}: {
  target: number;
  decimals?: number;
  suffix: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState<string>(() =>
    decimals > 0 ? target.toFixed(decimals) : target.toLocaleString("en-US"),
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString("en-US"));
        }
      },
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function ResultsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeOutcomeId, setActiveOutcomeId] = useState<string>(
    RESULTS_CONTENT.outcomes[0].id,
  );

  const activeOutcome =
    RESULTS_CONTENT.outcomes.find((o) => o.id === activeOutcomeId) ??
    RESULTS_CONTENT.outcomes[0];

  return (
    <section
      id="results"
      className="scroll-mt-24 bg-navy py-14 text-white sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
            {RESULTS_CONTENT.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {RESULTS_CONTENT.titlePrefix}{" "}
            <span className="text-emerald-400">
              {RESULTS_CONTENT.titleHighlight}
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {RESULTS_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* KPI Metric Strip with Animated Counters */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS_CONTENT.metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-colors hover:border-emerald-400/40 hover:bg-white/[0.08]"
            >
              <p className="text-3xl font-extrabold tracking-tight text-emerald-400 sm:text-4xl">
                <AnimatedMetricValue
                  target={metric.target}
                  decimals={metric.decimals}
                  suffix={metric.suffix}
                />
              </p>
              <p className="mt-2 text-sm font-bold text-white">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Real Delivery Outcomes */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
            {RESULTS_CONTENT.outcomes.map((outcome) => {
              const isSelected = activeOutcome.id === outcome.id;
              return (
                <motion.button
                  key={outcome.id}
                  type="button"
                  onClick={() => setActiveOutcomeId(outcome.id)}
                  onMouseEnter={() => setActiveOutcomeId(outcome.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-all ${
                    isSelected
                      ? "border-emerald-400/70 bg-[#112A4A] shadow-[0_18px_38px_-14px_rgba(16,185,129,0.28)]"
                      : "border-white/10 bg-[#0D213D] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                        {outcome.sector}
                      </span>
                    </div>
                    <span className="mt-2 inline-block rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                      {outcome.metric}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-white">
                      {outcome.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {outcome.summary}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Outcome Deliverables Spotlight */}
          <div className="rounded-2xl border border-emerald-400/30 bg-[#0D213D] p-6 lg:col-span-4">
            <p className="text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
              Verified Delivery Scope
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOutcome.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-3"
              >
                <h3 className="text-base font-bold text-white">
                  {activeOutcome.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-emerald-300">
                  {activeOutcome.sector} · {activeOutcome.metric}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {activeOutcome.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Quote CTA Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-[#0F6B4E]/30 via-[#0D213D] to-[#0D213D] p-7 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Ready to source your next turbine or MRO spare part?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Share your OEM part number, equipment model, or drawing for a
              verified quotation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#quick-rfq"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              <span>Request a Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15"
            >
              <span>Browse Products</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
