import { attributionCookie } from "@/lib/attribution";

/** First-party choice cookie. Accepted or declined, for 180 days. */
export const consentCookie = "yhhc_consent";
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
export const consentChangeEvent = "yhhc-consent";
export const consentOpenEvent = "yhhc-consent-open";

export type ConsentChoice = "accepted" | "declined";

const choicePattern = /(?:^|;\s*)yhhc_consent=(accepted|declined)(?=;|$)/;

export function parseConsent(cookieHeader: string | null | undefined): ConsentChoice | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(choicePattern);
  if (match?.[1] === "accepted") return "accepted";
  if (match?.[1] === "declined") return "declined";
  return null;
}

/**
 * True only after Accept.
 * Pass a Cookie header on the server. With no argument, the browser cookie is read.
 * A null or empty header is not consent.
 */
export function hasConsent(cookieHeader?: string | null): boolean {
  if (cookieHeader !== undefined) return parseConsent(cookieHeader) === "accepted";
  if (typeof document === "undefined") return false;
  return parseConsent(document.cookie) === "accepted";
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

export function openConsentChoices() {
  announce(consentOpenEvent);
}
