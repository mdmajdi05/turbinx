import {
  CheckCircleIcon,
  ClockFastIcon,
  DocumentCheckIcon,
  GlobeIcon,
} from "@/components/common/Icons";
import { WHY_CHOOSE_TURBINX } from "@/data/home";
import type { WhyChooseIconKey } from "@/types";

function renderWhyIcon(icon: WhyChooseIconKey) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "options":
      return <CheckCircleIcon className={cls} />;
    case "docs":
      return <DocumentCheckIcon className={cls} />;
    case "urgent":
      return <ClockFastIcon className={cls} />;
    case "global":
      return <GlobeIcon className={cls} />;
  }
}

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="border-b border-line bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-brand-soft px-3.5 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            <span>{WHY_CHOOSE_TURBINX.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {WHY_CHOOSE_TURBINX.titlePrefix}{" "}
            <span className="text-brand">{WHY_CHOOSE_TURBINX.titleHighlight}</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-body">
            {WHY_CHOOSE_TURBINX.subtitle}
          </p>
        </div>

        {/* 4 Value Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_TURBINX.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl border border-line bg-surface-subtle/60 p-6 transition-all duration-200 hover:border-brand/40 hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(10,25,47,0.12)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-brand">
                  {renderWhyIcon(item.icon)}
                </span>
                <span className="rounded-full border border-emerald-200/80 bg-brand-soft px-2.5 py-0.5 text-[10px] font-bold text-brand">
                  {item.metric}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold text-navy">
                {item.title}
              </h3>

              <p className="mt-2 flex-1 text-xs leading-relaxed text-body">
                {item.description}
              </p>

              <div className="mt-5 h-0.5 w-8 rounded-full bg-brand/30 transition-all duration-300 group-hover:w-14 group-hover:bg-brand" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
