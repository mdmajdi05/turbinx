import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import {
  SeoDetailsClient,
  SeoLoginGate,
  collectSeoDetails,
  isSeoAuthConfigured,
  isSeoAuthenticated,
} from "@/features/seo-details";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Internal SEO Audit Dashboard",
  description: "Password-protected internal SEO audit dashboard for TurbinX.",
  robots: {
    index: false,
    follow: false,
  },
};

async function SeoDetailsContent() {
  await connection();
  const configured = isSeoAuthConfigured();
  const authenticated = await isSeoAuthenticated();

  if (!configured || !authenticated) {
    return <SeoLoginGate configured={configured} />;
  }

  const report = collectSeoDetails();
  return <SeoDetailsClient report={report} />;
}

export default function SeoDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center bg-surface-subtle px-6 py-24 text-sm font-medium text-muted">
          Checking SEO dashboard session...
        </div>
      }
    >
      <SeoDetailsContent />
    </Suspense>
  );
}
