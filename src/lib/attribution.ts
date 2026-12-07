export const attributionCookie = "yhhc_attr";
export const attributionStorageKey = "yhhc.attr";

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  fbclid: string;
  gclid: string;
  ad_id: string;
  landing_path: string;
};

const empty = (): Attribution => ({
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  fbclid: "",
  gclid: "",
  ad_id: "",
  landing_path: "",
});

function clip(value: string, max = 120) {
  return value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);
}

export function readAttribution(search: string, landingPath = ""): Attribution {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const ad =
    params.get("ad_id") ||
    params.get("adid") ||
    params.get("fb_ad_id") ||
    "";
  return {
    utm_source: clip(params.get("utm_source") ?? ""),
    utm_medium: clip(params.get("utm_medium") ?? ""),
    utm_campaign: clip(params.get("utm_campaign") ?? ""),
    utm_content: clip(params.get("utm_content") ?? ""),
    fbclid: clip(params.get("fbclid") ?? ""),
    gclid: clip(params.get("gclid") ?? ""),
    ad_id: clip(ad),
    landing_path: clip(landingPath.split("?")[0] ?? "", 180),
  };
}

export function mergeAttribution(current: Attribution | null, next: Attribution): Attribution {
  const base = current ?? empty();
  const incomingHasCampaign = Boolean(next.utm_source || next.gclid || next.fbclid || next.ad_id);
  if (!incomingHasCampaign) {
    return { ...base, landing_path: base.landing_path || next.landing_path };
  }
  return {
    utm_source: next.utm_source || base.utm_source,
    utm_medium: next.utm_medium || base.utm_medium,
    utm_campaign: next.utm_campaign || base.utm_campaign,
    utm_content: next.utm_content || base.utm_content,
    fbclid: next.fbclid || base.fbclid,
    gclid: next.gclid || base.gclid,
    ad_id: next.ad_id || base.ad_id,
    landing_path: next.landing_path || base.landing_path,
  };
}

export function attributionFromCookieHeader(header: string | null | undefined): Attribution | null {
  if (!header) return null;
  const match = header.match(new RegExp(`(?:^|;\\s*)${attributionCookie}=([^;]+)`));
  if (!match) return null;
  try {
    return parseAttribution(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}

export function parseAttribution(raw: string | null | undefined): Attribution | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<Attribution>;
    const next = empty();
    for (const key of Object.keys(next) as (keyof Attribution)[]) {
      const item = value[key];
      if (typeof item === "string") next[key] = clip(item, key === "landing_path" ? 180 : 120);
    }
    return next;
  } catch {
    return null;
  }
}

export function sourceTag(utmSource: string): "src-meta" | "src-google" | null {
  const source = utmSource.toLowerCase();
  if (["facebook", "fb", "meta", "instagram", "ig"].includes(source)) return "src-meta";
  if (["google", "adwords", "gads"].includes(source)) return "src-google";
  return null;
}
