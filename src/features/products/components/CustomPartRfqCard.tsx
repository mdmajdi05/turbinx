import Image from "next/image";
import { MailIcon, WhatsAppIcon } from "@/components/common/Icons";
import { buildQuoteEmailHref, buildWhatsAppQuoteUrl } from "@/lib/social";

interface CustomPartRfqCardProps {
  searchQuery: string;
  scopeCategoryTitle?: string;
  scopeOemName?: string;
  previewImage?: string;
  onReset?: () => void;
}

export function CustomPartRfqCard({
  searchQuery,
  scopeCategoryTitle,
  scopeOemName,
  previewImage = "/images/division-turbine-parts.webp",
  onReset,
}: CustomPartRfqCardProps) {
  const cleanQuery = searchQuery.trim();
  const scopeParts = [scopeOemName, scopeCategoryTitle].filter(Boolean);
  const scopeLabel = scopeParts.length > 0 ? scopeParts.join(" · ") : undefined;

  const quoteMailtoHref = buildQuoteEmailHref(
    `Custom Sourcing RFQ: ${cleanQuery}${scopeLabel ? ` (${scopeLabel})` : ""}`,
    [
      "Hello TurbinX Sourcing Team,",
      "",
      "I searched your catalogue and would like to request sourcing availability and a formal quotation for the following part reference:",
      "",
      `- Searched Part / Reference: ${cleanQuery}`,
      ...(scopeOemName ? [`- Target OEM / Brand: ${scopeOemName}`] : []),
      ...(scopeCategoryTitle
        ? [`- Category Scope: ${scopeCategoryTitle}`]
        : []),
      "- Required Quantity: 1",
      "- Preferred Condition: New OEM / Certified / Overhauled",
      "- Equipment Frame & Destination Country: ",
      "",
      "Please share availability, traceability documentation, and estimated lead time.",
    ],
  );

  const whatsAppHref = buildWhatsAppQuoteUrl(cleanQuery, scopeLabel);

  return (
    <article className="mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-[0_14px_34px_-12px_rgba(10,25,47,0.12)] sm:mx-0">
      {/* Studio Image Header */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={previewImage}
          alt={`TurbinX custom sourcing inquiry for ${cleanQuery}`}
          fill
          sizes="(max-width: 640px) 100vw, 448px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-slate-900/30 to-transparent"
        />
        {scopeLabel && (
          <span className="absolute top-2.5 left-2.5 rounded-md bg-navy/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
            {scopeLabel}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="mt-4 flex flex-1 flex-col">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-[10px] font-bold tracking-wider text-brand uppercase">
            TurbinX Sourcing Desk
          </span>
        </div>

        <h3 className="mt-2.5 break-all text-lg font-extrabold tracking-tight text-navy">
          {cleanQuery}
        </h3>

        <p className="mt-1 break-all font-mono text-xs font-medium text-muted">
          P/N: {cleanQuery} &middot; Sourced on request
        </p>

        <p className="mt-2.5 text-xs leading-relaxed text-body">
          Our sourcing team will confirm availability, condition, traceability
          documentation, and lead time for this reference.
        </p>

        <div className="mt-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Quote Ready</span>
          </span>
        </div>

        {/* Dual Action Footer: Request a Quote (Email) + WhatsApp */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={quoteMailtoHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-navy-light"
          >
            <MailIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Request a Quote</span>
          </a>
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#15803D]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="mt-3 w-full cursor-pointer rounded-lg border border-line bg-surface-subtle py-1.5 text-[11px] font-semibold text-muted transition hover:border-navy/20 hover:text-navy"
          >
            Clear search &amp; reset filters
          </button>
        )}
      </div>
    </article>
  );
}
