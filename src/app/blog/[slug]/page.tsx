import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { DetailPageSkeleton } from "@/components/common/RouteSkeletons";
import blogData from "@/data/blog.json";
const { BLOG_POSTS } = blogData;
import { BlogDetailView } from "@/features/blog";
import { buildBlogPostingSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { buildBlogMetaTitle } from "@/lib/productSeo";
import { toSlug } from "@/lib/slugs";

function findCanonicalBlogPost(rawSlug: string) {
  const exact = BLOG_POSTS.find((p) => p.slug === rawSlug);
  if (exact) return { post: exact, isCanonical: true };

  const normalized = toSlug(decodeURIComponent(rawSlug));
  const aliased = BLOG_POSTS.find((p) => p.slug === normalized);
  if (aliased) return { post: aliased, isCanonical: false };

  return null;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = findCanonicalBlogPost(slug);
  if (!resolved) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested technical guide could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  const { post } = resolved;

  const parsedDate = new Date(post.publishedAt);
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? undefined
    : parsedDate.toISOString();

  return buildPageMetadata({
    title: buildBlogMetaTitle(post.title),
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: isoDate,
    authors: [post.author],
    keywords: [
      post.category,
      ...post.referencedMpns.map((m) => m.label),
      "gas turbine procurement guide",
    ],
  });
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = findCanonicalBlogPost(slug);

  if (!resolved) {
    notFound();
  }

  if (!resolved.isCanonical) {
    permanentRedirect(`/blog/${resolved.post.slug}`);
  }

  const { post } = resolved;

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    3,
  );

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          buildBlogPostingSchema(post),
        ]}
      />
      <BlogDetailView post={post} relatedPosts={relatedPosts} />
    </>
  );
}

export default function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
