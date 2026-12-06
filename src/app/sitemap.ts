import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:43123";
  return [
    "",
    "/energy",
    "/energy/women",
    "/energy/men",
    "/weight-loss",
    "/weight-loss/women",
    "/weight-loss/men",
    "/dismissed-by-doctors/women",
    "/dismissed-by-doctors/men",
    "/brain-fog/women",
    "/brain-fog/men",
    "/clothes-not-fitting/women",
    "/clothes-not-fitting/men",
  ].map((path) => ({
    url: new URL(path || "/", base).toString(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
