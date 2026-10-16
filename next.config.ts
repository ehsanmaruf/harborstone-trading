import type { NextConfig } from "next";

/**
 * Fully static build: `next build` emits plain HTML/CSS/JS into `out/`.
 * Security and cache headers can't be set from here for a static export,
 * so they live in `public/_headers` (Netlify / Cloudflare Pages),
 * `vercel.json` (Vercel) and `serve.json` (local preview).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  images: {
    // Images are pre-optimised to AVIF/WebP by scripts/optimize-images.mjs
    unoptimized: true,
  },
};

export default nextConfig;
