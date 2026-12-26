import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/common/Footer";
import { SourcingChatbot } from "@/components/common/SourcingChatbot";
import { JsonLd } from "@/components/common/JsonLd";
import { Navbar } from "@/components/common/Navbar";
import { QueryProvider } from "@/components/common/QueryProvider";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/schema";
import {
  BING_SITE_VERIFICATION,
  DEFAULT_OG_IMAGE,
  GOOGLE_SITE_VERIFICATION,
  GTM_ID,
  ROOT_DESCRIPTION,
  ROOT_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Gas Turbine & Industrial Spare Parts Supply`,
    template: `%s | ${SITE_NAME}`,
  },
  description: ROOT_DESCRIPTION,
  keywords: ROOT_KEYWORDS,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: `${SITE_NAME} | Gas Turbine & Industrial Spare Parts Supply`,
    description: ROOT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Precision Gas Turbine & Industrial Spare Parts Supply`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: `${SITE_NAME} | Gas Turbine & Industrial Spare Parts Supply`,
    description: ROOT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    ...(BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": BING_SITE_VERIFICATION } }
      : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
      </head>
      <body className="min-h-full flex flex-col bg-page text-heading">
        {GTM_ID ? (
          <>
            <Script
              id="turbinx-gtm-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());`,
              }}
            />
            <Script
              id="turbinx-gtm-loader"
              src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
              strategy="afterInteractive"
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        ) : null}
        <Navbar />
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <QueryProvider>
          <main className="flex-1">{children}</main>
        </QueryProvider>
        <Footer />
        <SourcingChatbot />
      </body>
    </html>
  );
}
