import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import { HtmlSitemapView } from "@/features/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "HTML Sitemap",
  description:
    "Browse the complete TurbinX site directory covering all system categories, OEM brands, indexed spare parts, and technical guides.",
  path: "/html-sitemap",
  keywords: [
    "TurbinX sitemap",
    "industrial spare parts directory",
    "gas turbine parts index",
  ],
});

export default function HtmlSitemapPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "HTML Sitemap", path: "/html-sitemap" },
        ])}
      />
      <HtmlSitemapView />
    </>
  );
}
