import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on TurbinX.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-surface-subtle px-6 py-24 text-center">
      <div className="max-w-md rounded-xl border border-line bg-white p-8 shadow-xs">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-navy">Page not found</h1>
        <p className="mt-2 text-sm text-body">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
