import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site is plain HTML/CSS/JS in `out/`, served by
  // Cloudflare Workers Static Assets (see wrangler.jsonc). No adapter needed.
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
