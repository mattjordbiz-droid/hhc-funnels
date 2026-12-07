import type { NextConfig } from "next";
import { indexablePaths, indexRobotsHeader, noindexRobotsHeader } from "./src/lib/indexing";

const noindex = [{ key: "X-Robots-Tag", value: noindexRobotsHeader }];
const indexFollow = [{ key: "X-Robots-Tag", value: indexRobotsHeader }];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  async headers() {
    // Catch-all noindex is listed first. Exact funnel paths come last so they override it.
    // robots.txt and sitemap.xml are left unset so crawlers can read both files.
    return [
      { source: "/", headers: noindex },
      { source: "/:path((?!robots\\.txt$|sitemap\\.xml$).*)", headers: noindex },
      ...indexablePaths.map((source) => ({ source, headers: indexFollow })),
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
