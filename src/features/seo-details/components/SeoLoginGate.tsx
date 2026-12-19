"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

interface SeoLoginGateProps {
  configured: boolean;
}

export function SeoLoginGate({ configured }: SeoLoginGateProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/seo-auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setError(data.error ?? "Authentication failed.");
        setIsSubmitting(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <section className="flex flex-1 items-center justify-center bg-surface-subtle px-4 py-16 sm:px-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="bg-navy px-6 py-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Internal Access Only
          </span>
          <h1 className="mt-3 text-xl font-bold tracking-tight">
            TurbinX SEO Audit Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            Sign in with your configured internal SEO dashboard credentials.
          </p>
        </div>

        <div className="p-6">
          {!configured && (
            <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <p className="font-bold">Environment variables not configured</p>
              <p className="mt-1">
                Set <code className="font-mono font-semibold">SEO_DASHBOARD_EMAIL</code>,{" "}
                <code className="font-mono font-semibold">SEO_DASHBOARD_PASSWORD</code>, and{" "}
                <code className="font-mono font-semibold">SEO_DASHBOARD_SECRET</code> in your{" "}
                <code className="font-mono">.env.local</code> or deployment environment to enable access.
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="seo-login-email"
                className="block text-xs font-semibold text-navy"
              >
                Email Address
              </label>
              <input
                id="seo-login-email"
                type="email"
                required
                autoComplete="username"
                disabled={!configured || isSubmitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seo@turbinx.com"
                className="mt-1.5 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="seo-login-password"
                className="block text-xs font-semibold text-navy"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="seo-login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  disabled={!configured || isSubmitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter dashboard password"
                  className="w-full rounded-xl border border-line bg-surface-subtle py-2.5 pr-16 pl-3.5 text-sm text-navy placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md px-2 py-1 text-[11px] font-semibold text-muted transition hover:bg-slate-200/70 hover:text-navy"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={!configured || isSubmitting}
              className="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Verifying..." : "Unlock SEO Dashboard"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
