import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { holdJaneNavigation, rememberMetaContact, trackJaneBooking, trackMetaLead } from "./meta-browser";

function useConsent(choice: "accepted" | "declined" | null, gpc = false) {
  const previous = globalThis.document;
  const previousNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  globalThis.document = {
    cookie: choice ? `yhhc_consent=${choice}` : "",
  } as Document;
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    enumerable: true,
    value: { globalPrivacyControl: gpc },
  });
  return () => {
    globalThis.document = previous;
    if (previousNavigator) Object.defineProperty(globalThis, "navigator", previousNavigator);
  };
}

test("the browser helper never reads the CAPI token or quiz answers", () => {
  const source = readFileSync(new URL("./meta-browser.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /META_CAPI_TOKEN/);
  assert.doesNotMatch(source, /quiz_/);
  assert.doesNotMatch(source, /symptoms/);
  assert.match(source, /hasConsent/);
  const pixel = readFileSync(new URL("../components/meta-pixel.tsx", import.meta.url), "utf8");
  assert.match(pixel, /loadMetaPixel/);
  assert.doesNotMatch(pixel, /fbevents\.js/);
  assert.doesNotMatch(pixel, /META_CAPI_TOKEN/);
  const loader = readFileSync(new URL("./meta-pixel-loader.ts", import.meta.url), "utf8");
  assert.match(loader, /https:\/\/connect\.facebook\.net\/en_US\/fbevents\.js/);
  assert.match(loader, /disablePushState/);
  assert.match(loader, /autoConfig/);
  assert.match(loader, /hasConsent\(\)/);
  assert.doesNotMatch(loader, /META_CAPI_TOKEN/);
});

test("with no consent cookie a Jane click keeps book_click, fires Schedule, and beacons the same event id", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  const restoreConsent = useConsent(null);
  const dataLayer: unknown[] = [];
  const fbqCalls: unknown[][] = [];
  const beacons: Array<{ url: string; data: Blob }> = [];
  const previous = globalThis.window;
  globalThis.window = {
    dataLayer,
    location: { pathname: "/energy/women" },
    navigator: {
      sendBeacon(url: string, data: Blob) {
        beacons.push({ url, data });
        return true;
      },
    },
    sessionStorage: {
      store: new Map<string, string>(),
      getItem(key: string) {
        return this.store.get(key) ?? null;
      },
      setItem(key: string, value: string) {
        this.store.set(key, value);
      },
    },
    dispatchEvent() {
      return true;
    },
    fbq(...args: unknown[]) {
      fbqCalls.push(args);
    },
  } as unknown as Window & typeof globalThis;
  try {
    rememberMetaContact({ email: "a@example.com", phone: "5615550100", firstName: "Alex" });
    const tracked = trackJaneBooking("energy-women");
    assert.ok(tracked);
    assert.deepEqual(dataLayer, [{ event: "book_click", funnel: "energy-women" }]);
    assert.equal(fbqCalls.length, 1);
    assert.equal(fbqCalls[0]?.[0], "track");
    assert.equal(fbqCalls[0]?.[1], "Schedule");
    assert.deepEqual(fbqCalls[0]?.[2], { value: 150, currency: "USD", content_name: "energy-women" });
    assert.equal((fbqCalls[0]?.[3] as { eventID?: string }).eventID, tracked.eventId);
    assert.equal(beacons[0]?.url, "/api/meta/schedule");
    const body = JSON.parse(await beacons[0].data.text()) as {
      eventId: string;
      contentName: string;
      email: string;
      pagePath: string;
    };
    assert.equal(body.eventId, tracked.eventId);
    assert.equal(body.contentName, "energy-women");
    assert.equal(body.email, "a@example.com");
    assert.equal(body.pagePath, "/energy/women");
    assert.equal(JSON.stringify(body).includes("quiz_"), false);

    fbqCalls.length = 0;
    trackMetaLead({ eventId: tracked.eventId, contentName: "running-on-empty" });
    assert.deepEqual(fbqCalls[0]?.[2], {});
    trackMetaLead({ eventId: tracked.eventId, contentName: "weight-loss-men" });
    assert.deepEqual(fbqCalls[1]?.[2], { content_name: "weight-loss-men" });
  } finally {
    restoreConsent();
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
});

test("an opt-out opens Jane directly and Meta stays quiet", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  const restoreConsent = useConsent("declined");
  const dataLayer: unknown[] = [];
  const fbqCalls: unknown[][] = [];
  const beacons: string[] = [];
  const stored = new Map<string, string>();
  let assigned = "";
  let prevented = false;
  const previous = globalThis.window;
  globalThis.window = {
    dataLayer,
    location: {
      pathname: "/energy/women",
      assign(url: string) {
        assigned = url;
      },
    },
    navigator: {
      sendBeacon(url: string) {
        beacons.push(url);
        return true;
      },
    },
    sessionStorage: {
      getItem(key: string) {
        return stored.get(key) ?? null;
      },
      setItem(key: string, value: string) {
        stored.set(key, value);
      },
    },
    dispatchEvent() {
      return true;
    },
    fbq(...args: unknown[]) {
      fbqCalls.push(args);
    },
    setTimeout(fn: () => void) {
      fn();
      return 0;
    },
  } as unknown as Window & typeof globalThis;
  try {
    rememberMetaContact({ email: "a@example.com", phone: "5615550100", firstName: "Alex" });
    assert.equal(stored.size, 0);
    assert.equal(trackJaneBooking("energy-women"), null);
    assert.deepEqual(dataLayer, [{ event: "book_click", funnel: "energy-women" }]);
    assert.equal(fbqCalls.length, 0);
    assert.equal(beacons.length, 0);
    dataLayer.length = 0;
    holdJaneNavigation(
      {
        preventDefault() {
          prevented = true;
        },
        metaKey: false,
        ctrlKey: false,
        shiftKey: false,
        altKey: false,
        button: 0,
        currentTarget: { href: "https://yourholistichealthconcierge.janeapp.com/#/staff_member/1/treatment/1" } as unknown as EventTarget,
      },
      "energy-women",
    );
  } finally {
    restoreConsent();
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
  assert.equal(prevented, false);
  assert.equal(assigned, "");
  assert.equal(fbqCalls.length, 0);
  assert.equal(beacons.length, 0);
  assert.deepEqual(dataLayer, [{ event: "book_click", funnel: "energy-women" }]);
});

test("Global Privacy Control blocks Schedule even when the cookie says accepted", () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  const restoreConsent = useConsent("accepted", true);
  const fbqCalls: unknown[][] = [];
  const beacons: string[] = [];
  const previous = globalThis.window;
  globalThis.window = {
    dataLayer: [],
    location: { pathname: "/energy/women" },
    navigator: {
      sendBeacon(url: string) {
        beacons.push(url);
        return true;
      },
    },
    sessionStorage: {
      getItem: () => null,
      setItem: () => undefined,
    },
    dispatchEvent() {
      return true;
    },
    fbq(...args: unknown[]) {
      fbqCalls.push(args);
    },
  } as unknown as Window & typeof globalThis;
  try {
    assert.equal(trackJaneBooking("energy-women"), null);
    assert.equal(fbqCalls.length, 0);
    assert.equal(beacons.length, 0);
  } finally {
    restoreConsent();
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
});

test("the booking click waits before opening Jane in the same tab", () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const restoreConsent = useConsent("accepted");
  let assigned = "";
  let prevented = false;
  const previous = globalThis.window;
  globalThis.window = {
    dataLayer: [],
    location: {
      pathname: "/energy/result",
      assign(url: string) {
        assigned = url;
      },
    },
    navigator: { sendBeacon: () => true },
    sessionStorage: {
      getItem: () => null,
      setItem: () => undefined,
    },
    dispatchEvent() {
      return true;
    },
    setTimeout(fn: () => void) {
      fn();
      return 0;
    },
  } as unknown as Window & typeof globalThis;
  try {
    holdJaneNavigation(
      {
        preventDefault() {
          prevented = true;
        },
        metaKey: false,
        ctrlKey: false,
        shiftKey: false,
        altKey: false,
        button: 0,
        currentTarget: { href: "https://yourholistichealthconcierge.janeapp.com/#/staff_member/1/treatment/1" } as unknown as EventTarget,
      },
      "energy",
      "energy-women",
    );
  } finally {
    restoreConsent();
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
  assert.equal(prevented, true);
  assert.equal(assigned, "https://yourholistichealthconcierge.janeapp.com/#/staff_member/1/treatment/1");
});
