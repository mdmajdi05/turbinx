import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import homeData from "@/data/home.json";
const { PROCUREMENT_FAQS } = homeData;
import { ContactPageView } from "@/features/contact";
import {
  buildBreadcrumbSchema,
  buildContactPageSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Submit gas turbine, compressor, automation control, or MRO spare-part inquiries directly to TurbinX at sales@turbinx.com for availability and export lead times.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Technical RFQ Desk",
  description: DESCRIPTION,
  path: "/contact",
  keywords: [
    "TurbinX contact",
    "request gas turbine quote",
    "industrial RFQ desk",
    "obsolete turbine control inquiry",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          buildContactPageSchema(DESCRIPTION),
          buildFaqSchema(PROCUREMENT_FAQS.slice(0, 4)),
        ]}
      />
      <ContactPageView />
    </>
  );
}
