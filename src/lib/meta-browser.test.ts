import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { holdJaneNavigation, rememberMetaContact, trackJaneBooking, trackMetaLead } from "./meta-browser";

test("the browser helper never reads the CAPI token or quiz answers", () => {
  const source = readFileSync(new URL("./meta-browser.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /META_CAPI_TOKEN/);
  assert.doesNotMatch(source, /quiz_/);
  assert.doesNotMatch(source, /symptoms/);
  const pixel = readFileSync(new URL("../components/meta-pixel.tsx", import.meta.url), "utf8");
  assert.match(pixel, /strategy="afterInteractive"/);
  assert.doesNotMatch(pixel, /META_CAPI_TOKEN/);
});

test("a Jane click keeps book_click, fires Schedule, and beacons the same event id", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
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
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
});

test("the booking click waits before opening Jane in the same tab", () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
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
    globalThis.window = previous;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
  }
  assert.equal(prevented, true);
  assert.equal(assigned, "https://yourholistichealthconcierge.janeapp.com/#/staff_member/1/treatment/1");
});
