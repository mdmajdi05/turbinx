"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/common/Icons";
import aboutData from "@/data/about.json";
import type { OperatorTeamFilter } from "@/types";
const { OPERATOR_TEAM_FILTERS, WHY_OPERATORS_CHOOSE_US_CONTENT } = aboutData;

export function WhyOperatorsChooseUsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTeamFilter, setActiveTeamFilter] =
    useState<OperatorTeamFilter>("all");

  const filteredReasons =
    activeTeamFilter === "all"
      ? WHY_OPERATORS_CHOOSE_US_CONTENT.reasons
      : WHY_OPERATORS_CHOOSE_US_CONTENT.reasons.filter(
          (r) => r.team === activeTeamFilter,
        );

  return (
    <section
      id="why-operators-choose-us"
      className="scroll-mt-24 border-b border-line bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            className="max-w-2xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-brand-soft px-3 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              {WHY_OPERATORS_CHOOSE_US_CONTENT.eyebrow}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {WHY_OPERATORS_CHOOSE_US_CONTENT.titlePrefix}{" "}
              <span className="text-brand">
                {WHY_OPERATORS_CHOOSE_US_CONTENT.titleHighlight}
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base">
              {WHY_OPERATORS_CHOOSE_US_CONTENT.subtitle}
            </p>
          </motion.div>

          {/* Interactive Team Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {OPERATOR_TEAM_FILTERS.map((filter) => {
              const active = activeTeamFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() =>
                    setActiveTeamFilter(filter.id as OperatorTeamFilter)
                  }
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "text-white"
                      : "border border-line bg-surface-subtle text-navy hover:border-brand/40 hover:text-brand"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-team-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-navy shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredReasons.map((reason, idx) => (
              <motion.div
                key={reason.id}
                layout
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.96, y: 14 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 10 }
                }
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface-subtle/50 p-6 transition-colors hover:border-brand/50 hover:bg-white hover:shadow-[0_18px_40px_-14px_rgba(10,25,47,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-brand transition-colors group-hover:border-emerald-200 group-hover:bg-brand-soft">
                      {reason.badge}
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-slate-300 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-body sm:text-sm">
                    {reason.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-line/80 pt-3.5 text-xs font-semibold text-navy">
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand" />
                  <span>{reason.highlight}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
