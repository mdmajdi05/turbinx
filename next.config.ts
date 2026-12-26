import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async rewrites() {
    return {
      // `sitemap.ts` uses `generateSitemaps`, which reserves `/sitemap.xml`
      // for Next's metadata route and only emits `/sitemap/[id].xml`. Rewrite
      // the conventional index URL before the filesystem route is evaluated.
      beforeFiles: [
        {
          source: "/sitemap.xml",
          destination: "/sitemap-index",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.turbinx.com",
          },
        ],
        destination: "https://turbinx.com/:path*",
        permanent: true,
      },
      {
        source: "/categories/:slug",
        destination: "/category/:slug",
        permanent: true,
      },
      {
        source: "/categories/:slug/:subcategory",
        destination: "/category/:subcategory",
        permanent: true,
      },
      {
        source: "/category/:slug/:subcategory",
        destination: "/category/:subcategory",
        permanent: true,
      },
      {
        source: "/product",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/product/:slug",
        destination: "/products/:slug",
        permanent: true,
      },
      {
        source: "/brand",
        destination: "/brands",
        permanent: true,
      },
      {
        source: "/brand/:slug",
        destination: "/brands/:slug",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blogs/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/sitemap.html",
        destination: "/html-sitemap",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
