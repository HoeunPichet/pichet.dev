import type { NextConfig } from "next";

/**
 * Static export: the deployed site is plain HTML/CSS/JS with no server runtime.
 * No API routes, server actions or middleware are used anywhere in the app.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  transpilePackages: ["three"],
};

export default nextConfig;
