"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ClockFastIcon,
  CogIcon,
  DocumentCheckIcon,
  ShieldCheckIcon,
} from "@/components/common/Icons";
import aboutData from "@/data/about.json";
const { WHAT_WE_STAND_FOR_CONTENT } = aboutData;

function renderValueIcon(icon: string) {
  switch (icon) {
    case "shield":
      return <ShieldCheckIcon className="h-5 w-5" />;
    case "document":
      return <DocumentCheckIcon className="h-5 w-5" />;
    case "clock":
      return <ClockFastIcon className="h-5 w-5" />;
    case "cog":
    default:
      return <CogIcon className="h-5 w-5" />;
  }
}

export function WhatWeStandForSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeValueId, setActiveValueId] = useState<string>(
    WHAT_WE_STAND_FOR_CONTENT.values[0].id,
  );

  return (
    <section
      id="what-we-stand-for"
      className="scroll-mt-24 border-b border-line bg-surface-subtle py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-brand-soft px-3 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
            {WHAT_WE_STAND_FOR_CONTENT.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            {WHAT_WE_STAND_FOR_CONTENT.titlePrefix}{" "}
            <span className="text-brand">
              {WHAT_WE_STAND_FOR_CONTENT.titleHighlight}
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base">
            {WHAT_WE_STAND_FOR_CONTENT.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT_WE_STAND_FOR_CONTENT.values.map((val, idx) => {
            const isSelected = activeValueId === val.id;
            return (
              <motion.button
                key={val.id}
                type="button"
                onClick={() => setActiveValueId(val.id)}
                onMouseEnter={() => setActiveValueId(val.id)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-colors ${
                  isSelected
                    ? "border-brand bg-white shadow-[0_20px_42px_-14px_rgba(15,107,78,0.2)]"
                    : "border-line bg-white/90 shadow-2xs hover:border-brand/45 hover:bg-white"
                }`}
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 ${
                    isSelected
                      ? "bg-brand"
                      : "bg-transparent group-hover:bg-brand/40"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${
                        isSelected
                          ? "scale-105 bg-brand text-white shadow-xs"
                          : "bg-brand-soft text-brand group-hover:bg-brand group-hover:text-white"
                      }`}
                    >
                      {renderValueIcon(val.icon)}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-navy">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-body sm:text-sm">
                    {val.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-line/80 pt-3.5">
                  <p
                    className={`text-[11px] leading-relaxed font-medium transition ${
                      isSelected ? "text-brand" : "text-muted"
                    }`}
                  >
                    {val.practiceNote}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
