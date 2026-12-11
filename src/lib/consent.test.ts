import assert from "node:assert/strict";
import test from "node:test";
import { attributionCookie } from "./attribution";
import {
  CONSENT_MAX_AGE_SECONDS,
  consentChangeEvent,
  consentCookie,
  hasConsent,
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

function installNavigator(gpc: boolean) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    enumerable: true,
    value: { globalPrivacyControl: gpc },
  });
  return () => {
    if (previous) Object.defineProperty(globalThis, "navigator", previous);
  };
}

test("tracking is allowed unless the cookie is declined or Global Privacy Control is on", () => {
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent(""), null);
  assert.equal(parseConsent("yhhc_consent=maybe"), null);
  assert.equal(parseConsent("yhhc_consent=declined"), "declined");
  assert.equal(parseConsent("theme=sage; yhhc_consent=accepted; other=1"), "accepted");
  assert.equal(hasConsent("theme=sage; yhhc_consent=accepted"), true);
  assert.equal(hasConsent("yhhc_consent=declined"), false);
  assert.equal(hasConsent(null), true);
  assert.equal(hasConsent(""), true);
  assert.equal(hasConsent("theme=sage"), true);
  assert.equal(hasConsent("yhhc_consent=accepted", "1"), false);
  assert.equal(hasConsent("yhhc_consent=declined", "1"), false);
  assert.equal(hasConsent(null, "1"), false);
  assert.equal(hasConsent("yhhc_consent=accepted", "0"), true);
  assert.equal(CONSENT_MAX_AGE_SECONDS, 60 * 60 * 24 * 180);
  assert.equal(consentCookie, "yhhc_consent");
});

test("hasConsent reads the browser cookie and Global Privacy Control", () => {
  const previousDocument = globalThis.document;
  const restoreNavigator = installNavigator(false);
  globalThis.document = { cookie: "" } as Document;
  try {
    assert.equal(hasConsent(), true);
    globalThis.document = { cookie: "yhhc_consent=accepted" } as Document;
    assert.equal(hasConsent(), true);
    globalThis.document = { cookie: "yhhc_consent=declined" } as Document;
    assert.equal(hasConsent(), false);
    restoreNavigator();
    const restoreGpc = installNavigator(true);
    try {
      globalThis.document = { cookie: "yhhc_consent=accepted" } as Document;
      assert.equal(hasConsent(), false);
      globalThis.document = { cookie: "" } as Document;
      assert.equal(hasConsent(), false);
    } finally {
      restoreGpc();
    }
  } finally {
    globalThis.document = previousDocument;
    restoreNavigator();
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
