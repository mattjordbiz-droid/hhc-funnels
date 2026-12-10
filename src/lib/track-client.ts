import { hasConsent } from "@/lib/consent";
import { loadMetaPixel } from "@/lib/meta-pixel-loader";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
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
    document.head.appendChild(script);
  });
}

/**
 * Fires a neutral Lead or Schedule event with no parameters.
 * Call this only from the neutral /events routes.
 * Do not pass quiz answers, funnel names, or health details.
 */
export async function fireNeutralEvent(event: "Lead" | "Schedule") {
  if (!hasConsent()) return;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  if (pixelId) {
    try {
      await loadMetaPixel();
      window.fbq!("track", event);
    } catch {
      /* A blocked tag should not affect the page. */
    }
  }

  if (measurementId) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        send_page_view: false,
        allow_enhanced_conversions: false,
      });
      await loadScript(
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`,
        "ga4",
      );
      window.gtag("event", event);
    } catch {
      /* A blocked tag should not affect the page. */
    }
  }
}
