import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";

// GitHub Pages serves this repo under a folder. Cloudflare previews serve it from the root.
const basePath =
  process.env.NODE_ENV === "production" && !process.env.CF_PAGES ? "/clear-vision-optometry" : "";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages serves directories with a trailing slash; matching it keeps
  // same-page hash links (e.g. /#book) as in-page scrolls instead of navigations.
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
