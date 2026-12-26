import type { Metadata } from "next";

export const SITE_NAME = "TurbinX";
export const DEFAULT_SITE_URL = "https://turbinx.com";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
)
  .replace(/\/+$/, "")
  .replace(/^(https?:\/\/)www\.(turbinx\.com)/i, "$1$2");

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-TFL9VH5Q";
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "FNQpbo7ciAWLmF1v_OLDd18MJT_LcxnAil22rMoLtr8";
export const BING_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() ||
  "49F1D9786DD0EE7E989DEA3F617D7A53";

export const DEFAULT_OG_IMAGE = "/opengraph-image.png";
export const TWITTER_HANDLE = "@TurbinX1";

export const ROOT_DESCRIPTION =
  "Precision gas turbine, compressor, automation, valve, instrumentation, and industrial spare parts quoted to exact OEM part number with worldwide export coordination.";

export const ROOT_KEYWORDS = [
  "gas turbine spare parts",
  "industrial spare parts",
  "GE gas turbine parts",
  "LM2500 parts",
  "Bently Nevada 3500",
  "Woodward actuators",
  "ABB automation spares",
  "Turbine MRO supply",
  "TurbinX",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
  publishedTime,
  authors,
  noIndex = false,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const fullTitle =
    absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(!noIndex
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
      images: [
        {
          url: ogImage,
          alt: fullTitle,
          ...(ogImage === DEFAULT_OG_IMAGE
            ? { width: 1200, height: 630 }
            : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large",
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          },
        }),
  };
}
