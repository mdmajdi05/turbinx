import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import blogData from "@/data/blog.json";
const { BLOG_POSTS } = blogData;
import { BlogListView } from "@/features/blog";
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Technical guides on gas turbine HGPI planning, Speedtronic & Bently Nevada obsolescence sourcing, condition grading, and industrial MRO procurement.";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering & Procurement Blog",
  description: DESCRIPTION,
  path: "/blog",
  keywords: [
    "gas turbine maintenance blog",
    "HGPI spare parts checklist",
    "Speedtronic Mark VI obsolete parts",
    "Bently Nevada 3500 procurement",
    "LM2500 MRO guide",
  ],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          buildCollectionPageSchema({
            name: "TurbinX Engineering & Procurement Blog",
            description: DESCRIPTION,
            path: "/blog",
            items: BLOG_POSTS.map((post) => ({
              name: post.title,
              path: `/blog/${post.slug}`,
            })),
          }),
        ]}
      />
      <BlogListView />
    </>
  );
}
