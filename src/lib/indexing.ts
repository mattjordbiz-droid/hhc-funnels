/** Production origin when NEXT_PUBLIC_SITE_URL is unset. */
export const SITE_URL_FALLBACK = "https://start.yourholistichealthconcierge.com";

/**
 * Public funnel landing pages. Ads and search should land on these.
 * Gender-neutral energy and weight pages are included; they are full landings,
 * not the home directory. Every other route stays noindex.
 */
export const indexablePaths = [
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
] as const;

const indexable = new Set<string>(indexablePaths);

export const indexRobots = { index: true, follow: true } as const;
export const noindexRobots = { index: false, follow: false } as const;

export const indexRobotsHeader = "index, follow";
export const noindexRobotsHeader = "noindex, nofollow";

export function siteOrigin(fromEnv = process.env.NEXT_PUBLIC_SITE_URL): string {
  const configured = fromEnv?.trim();
  return (configured || SITE_URL_FALLBACK).replace(/\/+$/, "");
}

export function absoluteUrl(path: string, origin = siteOrigin()): string {
  const base = origin.replace(/\/+$/, "");
  if (path === "/" || path === "") return base;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function isIndexablePath(pathname: string): boolean {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return indexable.has(normalized);
}
