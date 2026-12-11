import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async redirects() {
    return [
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
