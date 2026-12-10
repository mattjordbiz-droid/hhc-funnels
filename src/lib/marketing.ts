"use client";

import {
  attributionCookie,
  attributionStorageKey,
  mergeAttribution,
  parseAttribution,
  readAttribution,
  type Attribution,
} from "@/lib/attribution";
import { hasConsent } from "@/lib/consent";
import { rememberMetaContact, trackMetaLead } from "@/lib/meta-browser";

function loadScript(src: string, id: string) {
  if (document.getElementById(id)) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("tag failed"));
    document.head.appendChild(script);
  });
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

let tagsReady: Promise<void> | null = null;

export function startMarketing() {
  if (!hasConsent()) return Promise.resolve();
  if (tagsReady) return tagsReady;
  tagsReady = (async () => {
    const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
    const gads = process.env.NEXT_PUBLIC_GADS_ID;
    if (ga4 || gads) {
      ensureGtag();
      window.gtag!("js", new Date());
      if (ga4) {
        window.gtag!("config", ga4, { send_page_view: false });
      }
      if (gads) {
        window.gtag!("config", gads, { allow_enhanced_conversions: true });
      }
      const primary = ga4 || gads;
      if (primary) {
        await loadScript(
          `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primary)}`,
          "ga4",
        );
      }
    }
  })().catch(() => {
    tagsReady = null;
  });
  return tagsReady;
}

export function trackPageView() {
  if (!hasConsent()) return;
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  if (!ga4 || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_location: `${window.location.origin}/consult`,
    page_path: "/consult",
  });
}

export function trackQuizStart() {
  if (!hasConsent() || !process.env.NEXT_PUBLIC_GA4_ID || !window.gtag) return;
  window.gtag("event", "quiz_start");
}

export function trackQuizComplete() {
  if (!hasConsent() || !process.env.NEXT_PUBLIC_GA4_ID || !window.gtag) return;
  window.gtag("event", "quiz_complete");
}

export function trackConsultClick() {
  if (!hasConsent() || !process.env.NEXT_PUBLIC_GA4_ID || !window.gtag) return;
  window.gtag("event", "consult_booking_click");
}

async function postStandardEvent(body: { eventName: "Purchase" | "Schedule"; eventId: string }) {
  try {
    await fetch("/api/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    /* A blocked event should not stop the page. */
  }
}

export async function trackSchedule(eventId: string) {
  if (!eventId || !hasConsent()) return;
  await startMarketing();
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (pixel && window.fbq) window.fbq("track", "Schedule", { content_category: "consult" }, { eventID: eventId });
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  if (ga4 && window.gtag) window.gtag("event", "schedule", { event_id: eventId });
  await postStandardEvent({ eventName: "Schedule", eventId });
}

export async function trackPurchase(eventId: string) {
  if (!eventId || !hasConsent()) return;
  await startMarketing();
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (pixel && window.fbq) {
    window.fbq("track", "Purchase", { value: 150, currency: "USD", content_category: "consult" }, { eventID: eventId });
  }
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  if (ga4 && window.gtag) {
    window.gtag("event", "purchase", { transaction_id: eventId, value: 150, currency: "USD" });
  }
  await postStandardEvent({ eventName: "Purchase", eventId });
}

export async function trackLead(details: {
  email: string;
  phone: string;
  eventId: string;
  firstName?: string;
  contentName?: string;
}) {
  rememberMetaContact({
    email: details.email,
    phone: details.phone,
    firstName: details.firstName ?? "",
  });
  trackMetaLead({ eventId: details.eventId, contentName: details.contentName });
  if (!hasConsent()) return;
  await startMarketing();
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  if (ga4 && window.gtag) window.gtag("event", "generate_lead");
  const gads = process.env.NEXT_PUBLIC_GADS_ID;
  const label = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL;
  if (gads && label && window.gtag) {
    window.gtag("set", "user_data", {
      email: details.email.trim().toLowerCase(),
      phone_number: details.phone.replace(/\D/g, ""),
    });
    window.gtag("event", "conversion", { send_to: `${gads}/${label}` });
  }
}

export function rememberAttribution() {
  const next = readAttribution(window.location.search, window.location.pathname);
  const stored = parseAttribution(window.sessionStorage.getItem(attributionStorageKey));
  const merged = mergeAttribution(stored, next);
  window.sessionStorage.setItem(attributionStorageKey, JSON.stringify(merged));
  if (hasConsent()) {
    document.cookie = `${attributionCookie}=${encodeURIComponent(JSON.stringify(merged))}; Path=/; Max-Age=7776000; SameSite=Lax`;
  }
  return merged;
}

export function currentAttribution(): Attribution {
  return (
    parseAttribution(window.sessionStorage.getItem(attributionStorageKey)) ??
    readAttribution("", window.location.pathname)
  );
}
