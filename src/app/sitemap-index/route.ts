import { SITE_URL } from "@/lib/seo";
import { SITEMAP_LAST_MODIFIED, getSitemapIds } from "@/lib/sitemapConfig";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Dynamic XML sitemap index (rewritten from `/sitemap.xml` in next.config.ts).
 */
export function GET() {
  const lastmod = SITEMAP_LAST_MODIFIED.toISOString();
  const sitemaps = getSitemapIds()
    .map(
      ({ id }) => `  <sitemap>
    <loc>${SITE_URL}/sitemap/${id}.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps}
</sitemapindex>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
