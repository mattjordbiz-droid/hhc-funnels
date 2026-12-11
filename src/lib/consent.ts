import { attributionCookie } from "@/lib/attribution";

/** First-party choice cookie. Accepted or declined, for 180 days. */
export const consentCookie = "yhhc_consent";
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
export const consentChangeEvent = "yhhc-consent";

export type ConsentChoice = "accepted" | "declined";

const choicePattern = /(?:^|;\s*)yhhc_consent=(accepted|declined)(?=;|$)/;

export function parseConsent(cookieHeader: string | null | undefined): ConsentChoice | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(choicePattern);
  if (match?.[1] === "accepted") return "accepted";
  if (match?.[1] === "declined") return "declined";
  return null;
}

/** True when this browser sends Global Privacy Control. */
export function hasGlobalPrivacyControl() {
  if (typeof navigator === "undefined") return false;
  const signal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  return signal === true;
}

/**
 * True unless the visitor opted out.
 * No cookie means tracking is allowed. A declined cookie means opted out.
 * An accepted cookie stays allowed.
 * Pass a Cookie header on the server, plus the Sec-GPC header when the request has one.
 * With no argument, the browser cookie and Global Privacy Control are read.
 * Sec-GPC: 1, or navigator.globalPrivacyControl, wins over an accepted cookie.
 */
export function hasConsent(cookieHeader?: string | null, gpcHeader?: string | null): boolean {
  if (cookieHeader !== undefined) {
    if (gpcHeader === "1") return false;
    return parseConsent(cookieHeader) !== "declined";
  }
  if (hasGlobalPrivacyControl()) return false;
  if (typeof document === "undefined") return false;
  return parseConsent(document.cookie) !== "declined";
}

export function consentChoice(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  return parseConsent(document.cookie);
}

function writeChoice(choice: ConsentChoice) {
  document.cookie = `${consentCookie}=${choice}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax`;
}

function announce(name: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(name));
}

export function setConsent(choice: ConsentChoice) {
  writeChoice(choice);
  announce(consentChangeEvent);
}

function expireCookie(name: string) {
  const expired = `${name}=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
  document.cookie = expired;
  let host = "";
  try {
    host = window.location?.hostname ?? "";
  } catch {
    host = "";
  }
  if (!host || host === "localhost" || !host.includes(".")) return;
  const domain = host.split(".").slice(-2).join(".");
  document.cookie = `${expired}; Domain=.${domain}`;
}

/** Decline, and drop the Meta browser ids plus the ad-details cookie. */
export function withdrawConsent() {
  writeChoice("declined");
  expireCookie("_fbp");
  expireCookie("_fbc");
  expireCookie(attributionCookie);
  announce(consentChangeEvent);
}
