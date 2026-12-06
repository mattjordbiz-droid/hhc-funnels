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

function installFbq() {
  if (window.fbq) return;
  const fbq = ((...args: unknown[]) => {
    if (typeof fbq.callMethod === "function") fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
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
    document.head.appendChild(script);
  });
}

/**
 * Fires a neutral Lead or Schedule event with no parameters.
 * Call this only from the neutral /events routes.
 * Do not pass quiz answers, funnel names, or health details.
 */
export async function fireNeutralEvent(event: "Lead" | "Schedule") {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  if (pixelId) {
    try {
      installFbq();
      window.fbq!.disablePushState = true;
      window.fbq!("set", "autoConfig", false, pixelId);
      window.fbq!("init", pixelId);
      await loadScript("https://connect.facebook.net/en_US/fbevents.js", "meta-pixel");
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
