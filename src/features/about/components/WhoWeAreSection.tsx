"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircleIcon } from "@/components/common/Icons";
import aboutData from "@/data/about.json";
const { WHO_WE_ARE_CONTENT } = aboutData;
import turbinePartsImage from "../../../../public/images/division-turbine-parts.webp";

export function WhoWeAreSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activePillarId, setActivePillarId] = useState<string>(
    WHO_WE_ARE_CONTENT.pillars[0].id,
  );

  return (
    <section
      id="who-we-are"
      className="scroll-mt-24 border-b border-line bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-brand-soft px-3 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
              {WHO_WE_ARE_CONTENT.eyebrow}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {WHO_WE_ARE_CONTENT.titlePrefix}{" "}
              <span className="text-brand">{WHO_WE_ARE_CONTENT.titleHighlight}</span>
            </h2>
            <p className="mt-4 border-l-[3px] border-brand pl-4 text-sm leading-relaxed font-medium text-navy sm:text-[15px]">
              {WHO_WE_ARE_CONTENT.lead}
            </p>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-body">
              {WHO_WE_ARE_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25 }}
              className="group relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-slate-100 shadow-xs"
            >
              <Image
                src={turbinePartsImage}
                alt="Precision gas turbine blades, nozzles, and compressor hardware inspected on a metrology bench"
                fill
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </motion.div>
          </motion.div>

          {/* Interactive Sourcing Pillar Cards */}
          <div className="flex flex-col justify-center gap-4 lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">
              Select a capability to inspect verification scope
            </p>
            {WHO_WE_ARE_CONTENT.pillars.map((pillar, index) => {
              const isActive = activePillarId === pillar.id;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  onMouseEnter={() => setActivePillarId(pillar.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  className={`relative w-full cursor-pointer rounded-2xl border p-6 text-left transition-all ${
                    isActive
                      ? "border-brand/60 bg-white shadow-[0_18px_40px_-14px_rgba(15,107,78,0.18)]"
                      : "border-line bg-surface-subtle/60 hover:border-brand/35 hover:bg-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-pillar-bar"
                      className="absolute top-4 bottom-4 left-0 w-1 rounded-r-full bg-brand"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        isActive
                          ? "bg-brand text-white"
                          : "border border-emerald-200 bg-brand-soft text-brand"
                      }`}
                    >
                      {pillar.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {pillar.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-line/80 pt-3.5">
                          {pillar.verificationScope.map((scope) => (
                            <span
                              key={scope}
                              className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold text-brand"
                            >
                              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />
                              <span>{scope}</span>
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
