import Link from "next/link";
import { FOOTER_COLUMNS, SITE_INFO } from "@/data/home";
import { TurbinxLogoMark } from "./Icons";

export function Footer() {
  return (
    <footer id="footer" className="bg-footer text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <TurbinxLogoMark className="h-10 w-10 transition-transform duration-200 group-hover:scale-[1.03]" idPrefix="tx-footer" />
              <div className="flex flex-col leading-none">
                <span className="text-[21px] font-extrabold tracking-tight text-white">
                  Turbin<span className="text-emerald-400">X</span>
                </span>
                <span className="mt-0.5 text-[9.5px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                  Industrial Supply
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Precision gas turbine, compressor, automation, and aircraft spare
              parts supply supporting power generation, oil &amp; gas, and
              aviation MRO operations worldwide.
            </p>
            <p className="mt-4 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-medium text-emerald-400 transition hover:text-emerald-300"
              >
                {SITE_INFO.email}
              </a>
            </p>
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
