import Link from "next/link";
import homeData from "@/data/home.json";
const { FOOTER_COLUMNS, SITE_INFO } = homeData;
import { SOCIAL_LINKS } from "@/lib/social";
import { MailIcon, SocialIcon, TurbinxBrandLogo } from "./Icons";

export function Footer() {
  return (
    <footer id="footer" className="bg-footer text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <Link href="/" className="group inline-flex items-center">
              <TurbinxBrandLogo variant="dark" idPrefix="tx-footer" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Precision gas turbine, compressor, automation, and aircraft spare
              parts supply supporting power generation, oil &amp; gas, and
              aviation MRO operations worldwide.
            </p>
            <p className="mt-4 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2 font-medium text-emerald-400 transition hover:text-emerald-300"
              >
                <MailIcon className="h-4 w-4 shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
            </p>

            {/* Social Channels driven by single SOCIAL_LINKS variable */}
            <div
              className="mt-5 flex flex-wrap items-center gap-2.5"
              aria-label="TurbinX social and messaging channels"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/70 text-slate-300 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-emerald-500/15 hover:text-emerald-400"
                >
                  <SocialIcon name={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold tracking-wide text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 TurbinX Industrial Parts &amp; Engineering Supply. All
            rights reserved.
          </p>
          <p className="text-slate-500">
            Gas Turbine &middot; Compressor &middot; Aviation MRO Spare Parts
          </p>
        </div>
      </div>
    </footer>
  );
}
