import type { MetadataRoute } from "next";
import { absoluteUrl, indexablePaths } from "@/lib/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
}
