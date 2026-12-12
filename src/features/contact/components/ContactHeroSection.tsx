"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockFastIcon,
  GlobeIcon,
  MailIcon,
} from "@/components/common/Icons";
import contactData from "@/data/contact.json";
const { CONTACT_CHANNELS, CONTACT_PAGE_HERO } = contactData;

function renderChannelIcon(icon: string) {
  switch (icon) {
    case "clock":
      return <ClockFastIcon className="h-5 w-5" />;
    case "globe":
      return <GlobeIcon className="h-5 w-5" />;
    case "mail":
    default:
      return <MailIcon className="h-5 w-5" />;
  }
}

export function ContactHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip border-b border-line bg-gradient-to-b from-surface-subtle to-white py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,107,78,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,107,78,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_30%,#000_55%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy">Contact</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-brand uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            <span>{CONTACT_PAGE_HERO.badge}</span>
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            {CONTACT_PAGE_HERO.titlePrefix}{" "}
            <span className="text-brand">{CONTACT_PAGE_HERO.titleHighlight}</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
            {CONTACT_PAGE_HERO.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {CONTACT_PAGE_HERO.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy shadow-2xs"
              >
                <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-brand" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3 Channel Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONTACT_CHANNELS.map((channel, idx) => (
            <motion.div
              key={channel.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.1 + idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-2xs transition-colors hover:border-brand/45 hover:shadow-[0_18px_40px_-14px_rgba(10,25,47,0.14)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    {renderChannelIcon(channel.icon)}
                  </span>
                  <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-1 text-[10px] font-bold tracking-wider text-muted uppercase">
                    {channel.badge}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-navy">
                  {channel.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-body sm:text-sm">
                  {channel.description}
                </p>
              </div>

              <div className="mt-5 border-t border-line/70 pt-3.5">
                {channel.actionHref.startsWith("mailto:") ? (
                  <a
                    href={channel.actionHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
                  >
                    <span>{channel.actionLabel}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={channel.actionHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition hover:text-brand-dark"
                  >
                    <span>{channel.actionLabel}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
