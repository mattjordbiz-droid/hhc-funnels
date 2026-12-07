/** Funnel slugs Meta may receive. Health answers, symptoms, and conditions are not slugs. */
const FUNNEL_SLUG =
  /^(?:(?:ideal|book|video)-)?(?:energy|weight-loss|dismissed|brain-fog|clothes-not-fitting)-(?:women|men|neutral)$/;

const FB_COOKIE = /^fb\.[\w.-]{1,180}$/;

export const SCHEDULE_VALUE = 150;
export const SCHEDULE_CURRENCY = "USD";
export const JANE_SCHEDULE_DELAY_MS = 200;

export function funnelContentName(value: string | null | undefined): string | null {
  if (!value) return null;
  const slug = value.trim().toLowerCase();
  return FUNNEL_SLUG.test(slug) ? slug : null;
}

/** Path only. Query strings are dropped so health details cannot ride along in the URL. */
export function safeEventSourceUrl(origin: string, pagePath?: string | null): string {
  let base = "";
  try {
    base = new URL(origin).origin;
  } catch {
    base = origin.trim().split("?")[0]?.replace(/\/+$/, "") ?? "";
  }
  if (!pagePath) return base;
  let path = pagePath.trim();
  if (!path) return base;
  if (path.includes("?") || path.includes("#") || path.startsWith("http")) {
    try {
      path = new URL(path, base || "https://example.com").pathname;
    } catch {
      return base;
    }
  }
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || path.includes("..")) return base;
  if (path.length > 180 || path.startsWith("/api/")) return base;
  return path === "/" ? base : `${base}${path}`;
}

export function cookieValue(header: string | null | undefined, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    if (trimmed.slice(0, eq) !== name) continue;
    const raw = trimmed.slice(eq + 1);
    try {
      return decodeURIComponent(raw).trim();
    } catch {
      return raw.trim();
    }
  }
  return null;
}

export function metaClickIds(
  cookieHeader: string | null | undefined,
  fbclid?: string | null,
  now = Date.now(),
): { fbp: string | null; fbc: string | null } {
  const fbpRaw = cookieValue(cookieHeader, "_fbp");
  const fbcRaw = cookieValue(cookieHeader, "_fbc");
  const fbp = fbpRaw && FB_COOKIE.test(fbpRaw) ? fbpRaw : null;
  let fbc = fbcRaw && FB_COOKIE.test(fbcRaw) ? fbcRaw : null;
  if (!fbc && fbclid) {
    const id = fbclid.trim();
    if (/^[\w-]{8,200}$/.test(id)) fbc = `fb.1.${now}.${id}`;
  }
  return { fbp, fbc };
}

export function capiClientIp(ip: string | null | undefined): string | null {
  if (!ip) return null;
  const value = ip.trim();
  if (!value || value === "local" || value.length > 45) return null;
  if (!/^[\da-fA-F:.]+$/.test(value)) return null;
  return value;
}

export function refererPathname(referer: string | null | undefined): string | null {
  if (!referer) return null;
  try {
    return new URL(referer).pathname;
  } catch {
    return null;
  }
}
