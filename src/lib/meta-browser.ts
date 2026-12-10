import { trackBookClick } from "@/lib/book-click";
import { hasConsent } from "@/lib/consent";
import { funnelContentName, JANE_SCHEDULE_DELAY_MS, SCHEDULE_CURRENCY, SCHEDULE_VALUE } from "@/lib/meta-match";

const contactKey = "yhhc.meta.contact";

type Fbq = NonNullable<Window["fbq"]>;

type MetaContact = {
  email: string;
  phone: string;
  firstName: string;
};

function pixelEnabled() {
  return /^\d{5,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "");
}

function whenFbq(run: (fbq: Fbq) => void) {
  if (typeof window === "undefined" || !pixelEnabled() || !hasConsent()) return;
  if (window.fbq) {
    run(window.fbq);
    return;
  }
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (window.fbq) {
      window.clearInterval(timer);
      run(window.fbq);
    } else if (tries >= 50) {
      window.clearInterval(timer);
    }
  }, 100);
}

export function trackMetaPageView() {
  whenFbq((fbq) => {
    fbq("track", "PageView");
  });
}

export function trackMetaViewContent(contentName: string) {
  const safe = funnelContentName(contentName);
  if (!safe) return;
  whenFbq((fbq) => {
    fbq("track", "ViewContent", { content_name: safe });
  });
}

export function trackMetaLead(input: { eventId: string; contentName?: string | null }) {
  const eventId = input.eventId.trim();
  if (!/^[\w-]{8,80}$/.test(eventId)) return;
  const safe = funnelContentName(input.contentName);
  whenFbq((fbq) => {
    const params = safe ? { content_name: safe } : {};
    fbq("track", "Lead", params, { eventID: eventId });
  });
}

export function rememberMetaContact(contact: { email?: string; phone?: string; firstName?: string }) {
  if (typeof window === "undefined" || !hasConsent()) return;
  try {
    const current = readMetaContact() ?? { email: "", phone: "", firstName: "" };
    const next: MetaContact = {
      email: (contact.email || current.email).slice(0, 120),
      phone: (contact.phone || current.phone).slice(0, 30),
      firstName: (contact.firstName || current.firstName).slice(0, 60),
    };
    window.sessionStorage.setItem(contactKey, JSON.stringify(next));
  } catch {
    /* Private mode. Matching still works from the lead the server already has. */
  }
}

export function readMetaContact(): MetaContact | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(contactKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Record<string, unknown>;
    return {
      email: typeof record.email === "string" ? record.email : "",
      phone: typeof record.phone === "string" ? record.phone : "",
      firstName: typeof record.firstName === "string" ? record.firstName : "",
    };
  } catch {
    return null;
  }
}

export function trackJaneBooking(funnel: string, contentName = funnel) {
  trackBookClick(funnel);
  if (typeof window === "undefined" || !hasConsent()) return null;
  const eventId = crypto.randomUUID();
  const safe = funnelContentName(contentName);
  whenFbq((fbq) => {
    const params: Record<string, string | number> = {
      value: SCHEDULE_VALUE,
      currency: SCHEDULE_CURRENCY,
    };
    if (safe) params.content_name = safe;
    fbq("track", "Schedule", params, { eventID: eventId });
  });
  const contact = readMetaContact();
  const body = JSON.stringify({
    eventId,
    contentName: safe ?? "",
    pagePath: window.location.pathname,
    email: contact?.email ?? "",
    phone: contact?.phone ?? "",
    firstName: contact?.firstName ?? "",
  });
  try {
    const blob = new Blob([body], { type: "application/json" });
    const sent = window.navigator.sendBeacon?.("/api/meta/schedule", blob) ?? false;
    if (!sent) {
      void fetch("/api/meta/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => undefined);
    }
  } catch {
    /* A blocked beacon should not stop the booking link. */
  }
  return { eventId };
}

type JaneClick = {
  preventDefault(): void;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
  currentTarget: EventTarget | null;
};

function anchorHref(target: EventTarget | null) {
  if (!target || !("href" in target)) return "";
  const href = (target as { href?: unknown }).href;
  return typeof href === "string" ? href : "";
}

/** Fires Schedule, then waits briefly so the pixel and beacon leave before Jane opens. */
export function holdJaneNavigation(event: JaneClick, funnel: string, contentName?: string) {
  if (!hasConsent()) {
    trackBookClick(funnel);
    return;
  }
  trackJaneBooking(funnel, contentName);
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const href = anchorHref(event.currentTarget);
  if (!href) return;
  event.preventDefault();
  window.setTimeout(() => {
    window.location.assign(href);
  }, JANE_SCHEDULE_DELAY_MS);
}
