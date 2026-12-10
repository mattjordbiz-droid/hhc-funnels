import assert from "node:assert/strict";
import test from "node:test";
import { attributionCookie } from "./attribution";
import {
  CONSENT_MAX_AGE_SECONDS,
  consentChangeEvent,
  consentCookie,
  consentOpenEvent,
  hasConsent,
  openConsentChoices,
  parseConsent,
  setConsent,
  withdrawConsent,
} from "./consent";

function installBrowser() {
  const writes: string[] = [];
  const events: string[] = [];
  const previousDocument = globalThis.document;
  const previousWindow = globalThis.window;
  const documentStub = {
    set cookie(value: string) {
      writes.push(value);
    },
    get cookie() {
      return writes.map((item) => item.split(";")[0]?.trim() ?? "").join("; ");
    },
  };
  globalThis.document = documentStub as unknown as Document;
  globalThis.window = {
    location: { hostname: "start.example.com" },
    dispatchEvent(event: Event) {
      events.push(event.type);
      return true;
    },
  } as unknown as Window & typeof globalThis;
  return {
    writes,
    events,
    restore() {
      globalThis.document = previousDocument;
      globalThis.window = previousWindow;
    },
  };
}

test("consent is accepted only when the cookie says accepted", () => {
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent(""), null);
  assert.equal(parseConsent("yhhc_consent=maybe"), null);
  assert.equal(parseConsent("yhhc_consent=declined"), "declined");
  assert.equal(parseConsent("theme=sage; yhhc_consent=accepted; other=1"), "accepted");
  assert.equal(hasConsent("theme=sage; yhhc_consent=accepted"), true);
  assert.equal(hasConsent("yhhc_consent=declined"), false);
  assert.equal(hasConsent(null), false);
  assert.equal(hasConsent(""), false);
  assert.equal(CONSENT_MAX_AGE_SECONDS, 60 * 60 * 24 * 180);
  assert.equal(consentCookie, "yhhc_consent");
});

test("hasConsent reads the browser cookie when no header is passed", () => {
  const previousDocument = globalThis.document;
  globalThis.document = { cookie: "yhhc_consent=accepted" } as Document;
  try {
    assert.equal(hasConsent(), true);
    globalThis.document = { cookie: "yhhc_consent=declined" } as Document;
    assert.equal(hasConsent(), false);
  } finally {
    globalThis.document = previousDocument;
  }
});

test("setConsent stores the choice for 180 days and announces it", () => {
  const browser = installBrowser();
  try {
    setConsent("accepted");
    assert.equal(browser.writes.length, 1);
    assert.match(browser.writes[0] ?? "", new RegExp(`^${consentCookie}=accepted;`));
    assert.match(browser.writes[0] ?? "", /Path=\//);
    assert.match(browser.writes[0] ?? "", new RegExp(`Max-Age=${CONSENT_MAX_AGE_SECONDS}`));
    assert.match(browser.writes[0] ?? "", /SameSite=Lax/);
    assert.deepEqual(browser.events, [consentChangeEvent]);
    assert.equal(hasConsent(), true);
  } finally {
    browser.restore();
  }
});

test("withdrawConsent declines and clears Meta and attribution cookies", () => {
  const browser = installBrowser();
  try {
    withdrawConsent();
    const joined = browser.writes.join("\n");
    assert.match(joined, new RegExp(`${consentCookie}=declined;`));
    assert.match(joined, new RegExp(`Max-Age=${CONSENT_MAX_AGE_SECONDS}`));
    assert.match(joined, /_fbp=;/);
    assert.match(joined, /_fbc=;/);
    assert.match(joined, new RegExp(`${attributionCookie}=;`));
    assert.match(joined, /Max-Age=0/);
    assert.deepEqual(browser.events, [consentChangeEvent]);
    assert.equal(hasConsent(), false);
  } finally {
    browser.restore();
  }
});

test("Cookie choices asks the banner to open", () => {
  const browser = installBrowser();
  try {
    openConsentChoices();
    assert.deepEqual(browser.events, [consentOpenEvent]);
    assert.equal(browser.writes.length, 0);
  } finally {
    browser.restore();
  }
});
