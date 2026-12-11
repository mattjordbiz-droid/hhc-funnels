import { createHash } from "node:crypto";
import { hasConsent } from "@/lib/consent";
import {
  capiClientIp,
  funnelContentName,
  metaClickIds,
  safeEventSourceUrl,
  SCHEDULE_CURRENCY,
  SCHEDULE_VALUE,
} from "@/lib/meta-match";

export type CapiEventName = "Lead" | "Schedule" | "Purchase";

export type CapiEventInput = {
  eventName: CapiEventName;
  eventId: string;
  origin: string;
  pagePath?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  cookieHeader?: string | null;
  /** Sec-GPC header. "1" opts out and wins over an accepted cookie. */
  gpc?: string | null;
  fbclid?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  zip?: string | null;
  contentName?: string | null;
  now?: number;
};

type CapiUserData = Record<string, string | string[]>;
type CapiCustomData = Record<string, string | number>;

export type CapiBody = {
  data: Array<{
    event_name: CapiEventName;
    event_time: number;
    event_id: string;
    action_source: "website";
    event_source_url: string;
    user_data: CapiUserData;
    custom_data?: CapiCustomData;
  }>;
  test_event_code?: string;
};

export type ScheduleBeacon = {
  eventId: string;
  contentName: string;
  pagePath: string;
  email: string;
  phone: string;
  firstName: string;
  zip: string;
};

let missingTokenLogged = false;

export function resetCapiNotice() {
  missingTokenLogged = false;
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function hashEmail(email: string): string | null {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return null;
  return sha256(normalized);
}

export function hashPhone(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `1${digits}`;
  if (digits.length < 10 || digits.length > 15) return null;
  return sha256(digits);
}

export function hashFirstName(name: string): string | null {
  const normalized = name.trim().toLowerCase().normalize("NFKC").replace(/[^\p{L}]/gu, "");
  if (!normalized) return null;
  return sha256(normalized);
}

export function hashZip(zip: string): string | null {
  const compact = zip.trim().toLowerCase().replace(/[\s-]/g, "");
  const us = compact.match(/^(\d{5})(?:\d{4})?$/);
  const normalized = us ? us[1] : compact;
  if (!/^[a-z0-9]{3,10}$/.test(normalized)) return null;
  return sha256(normalized);
}

function clip(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);
}

/** Reads only contact and routing fields. Extra keys, including quiz answers, are ignored. */
export function readScheduleBeacon(input: unknown): ScheduleBeacon | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const record = input as Record<string, unknown>;
  const eventId = clip(record.eventId, 80);
  if (!/^[\w-]{8,80}$/.test(eventId)) return null;
  return {
    eventId,
    contentName: clip(record.contentName, 80),
    pagePath: clip(record.pagePath, 180),
    email: clip(record.email, 120),
    phone: clip(record.phone, 30),
    firstName: clip(record.firstName, 60),
    zip: clip(record.zip, 12),
  };
}

export function buildCapiBody(input: CapiEventInput): CapiBody | null {
  const eventId = input.eventId.trim().slice(0, 80);
  if (!/^[\w-]{8,80}$/.test(eventId)) return null;
  const now = input.now ?? Date.now();
  const clicks = metaClickIds(input.cookieHeader, input.fbclid, now);
  const userData: CapiUserData = {};
  const email = input.email ? hashEmail(input.email) : null;
  const phone = input.phone ? hashPhone(input.phone) : null;
  const firstName = input.firstName ? hashFirstName(input.firstName) : null;
  const zip = input.zip ? hashZip(input.zip) : null;
  if (email) userData.em = [email];
  if (phone) userData.ph = [phone];
  if (firstName) userData.fn = [firstName];
  if (zip) userData.zp = [zip];
  if (clicks.fbp) userData.fbp = clicks.fbp;
  if (clicks.fbc) userData.fbc = clicks.fbc;
  const ip = capiClientIp(input.ip);
  if (ip) userData.client_ip_address = ip;
  const userAgent = input.userAgent?.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 512) ?? "";
  if (userAgent) userData.client_user_agent = userAgent;

  const customData: CapiCustomData = {};
  const contentName = funnelContentName(input.contentName);
  if (contentName) customData.content_name = contentName;
  if (input.eventName === "Schedule" || input.eventName === "Purchase") {
    customData.value = SCHEDULE_VALUE;
    customData.currency = SCHEDULE_CURRENCY;
  }

  const event: CapiBody["data"][number] = {
    event_name: input.eventName,
    event_time: Math.floor(now / 1000),
    event_id: eventId,
    action_source: "website",
    event_source_url: safeEventSourceUrl(input.origin, input.pagePath),
    user_data: userData,
  };
  if (Object.keys(customData).length > 0) event.custom_data = customData;
  return { data: [event] };
}

function noteMissingToken() {
  if (missingTokenLogged) return;
  missingTokenLogged = true;
  console.info("META_CAPI_TOKEN is unset. Conversions API events are not sent.");
}

export async function sendMetaCapi(input: CapiEventInput, fetchImpl: typeof fetch = fetch): Promise<void> {
  if (!hasConsent(input.cookieHeader ?? null, input.gpc)) return;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  if (!/^\d{5,20}$/.test(pixelId)) return;
  const token = process.env.META_CAPI_TOKEN?.trim() ?? "";
  if (!token) {
    noteMissingToken();
    return;
  }
  const built = buildCapiBody(input);
  if (!built) return;
  const testCode = process.env.META_TEST_EVENT_CODE?.trim() ?? "";
  if (/^[A-Za-z0-9_-]{1,32}$/.test(testCode)) built.test_event_code = testCode;
  try {
    const response = await fetchImpl(`https://graph.facebook.com/v21.0/${pixelId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...built, access_token: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) console.error("Meta CAPI failed", input.eventName, response.status);
  } catch {
    console.error("Meta CAPI failed", input.eventName);
  }
}
