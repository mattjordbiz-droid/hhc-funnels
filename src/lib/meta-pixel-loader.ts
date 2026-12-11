import { hasConsent } from "@/lib/consent";

/**
 * Loads fbevents.js and initializes the pixel unless the visitor opted out.
 * disablePushState and autoConfig stay off so Meta does not scrape page text
 * or send a second page view on App Router changes.
 */

function safePixelId() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^\d{5,20}$/.test(pixelId) ? pixelId : "";
}

function installFbq() {
  if (window.fbq) return;
  const fbq = ((...args: unknown[]) => {
    if (typeof fbq.callMethod === "function") fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as NonNullable<Window["fbq"]>;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
}

function loadScript(src: string, id: string) {
  const existing = document.getElementById(id);
  if (existing) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("tag failed"));
    const first = document.getElementsByTagName("script")[0];
    if (first?.parentNode) first.parentNode.insertBefore(script, first);
    else document.head.appendChild(script);
  });
}

let pending: Promise<void> | null = null;
let ready = false;

export function loadMetaPixel(): Promise<void> {
  if (typeof window === "undefined" || !hasConsent()) return Promise.resolve();
  const pixelId = safePixelId();
  if (!pixelId) return Promise.resolve();
  if (ready) return Promise.resolve();
  if (pending) return pending;
  pending = (async () => {
    installFbq();
    const fbq = window.fbq!;
    fbq.disablePushState = true;
    fbq("set", "autoConfig", false, pixelId);
    fbq("init", pixelId);
    fbq("track", "PageView");
    await loadScript("https://connect.facebook.net/en_US/fbevents.js", "meta-pixel");
    ready = true;
  })().catch((error: unknown) => {
    pending = null;
    throw error;
  });
  return pending;
}
