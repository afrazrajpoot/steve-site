import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Not a static export any more: /api/stevebot is a server route that keeps the
  // n8n webhook secret off the browser. Every page is still prerendered as static
  // HTML; only the API route runs as a Vercel function.
  // Set STATIC_EXPORT=1 for the in-chat preview build (the bot can't answer there).
  output: process.env.STATIC_EXPORT ? "export" : undefined,
  // Only for the in-chat preview build; unset for real deploys.
  basePath: process.env.PREVIEW_BASE_PATH || undefined,
  // Pages are emitted as /cv/index.html etc. so clean URLs work on any static host.
  trailingSlash: true,
  images: { unoptimized: true },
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
