import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export (per the content doc): the site is plain HTML/CSS/JS in `out/`.
  // Vercel deploys this as-is with zero config.
  output: "export",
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
