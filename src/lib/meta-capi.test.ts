import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { funnelContentName, metaClickIds, safeEventSourceUrl } from "./meta-match";
import {
  buildCapiBody,
  hashEmail,
  hashFirstName,
  hashPhone,
  hashZip,
  readScheduleBeacon,
  resetCapiNotice,
  sendMetaCapi,
} from "./meta-capi";

const sha = (value: string) => createHash("sha256").update(value).digest("hex");

test("hashes are normalized and raw contact values are not the hash input leftovers", () => {
  assert.equal(hashEmail("  Alex@Example.com "), sha("alex@example.com"));
  assert.equal(hashPhone("(561) 555-0100"), sha("15615550100"));
  assert.equal(hashFirstName(" Mary-Ann "), sha("maryann"));
  assert.equal(hashZip("33431-1234"), sha("33431"));
  assert.equal(hashEmail("not-an-email"), null);
  assert.equal(hashZip(""), null);
});

test("funnel slugs are allowlisted and health text is not", () => {
  assert.equal(funnelContentName("energy-women"), "energy-women");
  assert.equal(funnelContentName("Weight-Loss-Men"), "weight-loss-men");
  assert.equal(funnelContentName("clothes-not-fitting-women"), "clothes-not-fitting-women");
  assert.equal(funnelContentName("ideal-energy-women"), "ideal-energy-women");
  assert.equal(funnelContentName("running-on-empty"), null);
  assert.equal(funnelContentName("tired"), null);
  assert.equal(funnelContentName("energy-women?symptoms=tired"), null);
});

test("event source urls drop query strings", () => {
  assert.equal(
    safeEventSourceUrl("https://start.example.com", "/energy/quiz?angle=energy&quiz_goal=steady"),
    "https://start.example.com/energy/quiz",
  );
  assert.equal(
    safeEventSourceUrl("https://start.example.com/ignored", "/energy/women"),
    "https://start.example.com/energy/women",
  );
  assert.equal(safeEventSourceUrl("https://start.example.com", "/api/lead"), "https://start.example.com");
});

test("fbp and fbc come from cookies, with fbclid as a fallback", () => {
  const ids = metaClickIds("_fbp=fb.1.10.20; _fbc=fb.1.10.clk", null, 99);
  assert.equal(ids.fbp, "fb.1.10.20");
  assert.equal(ids.fbc, "fb.1.10.clk");
  const built = metaClickIds("", "IwAR12345678", 1700000000000);
  assert.equal(built.fbc, "fb.1.1700000000000.IwAR12345678");
  assert.equal(built.fbp, null);
});

test("Lead and Schedule payloads keep health answers out of custom data", () => {
  const lead = buildCapiBody({
    eventName: "Lead",
    eventId: "11111111-2222-4333-8444-555555555555",
    origin: "https://start.example.com",
    pagePath: "/energy/quiz?quiz_goal=steady-energy",
    ip: "203.0.113.8",
    userAgent: "TestAgent",
    cookieHeader: "_fbp=fb.1.10.20",
    email: "Alex@Example.com",
    phone: "5615550100",
    firstName: "Alex",
    zip: "33431",
    contentName: "energy-women",
    now: 1_700_000_000_000,
  });
  assert.ok(lead);
  const serialized = JSON.stringify(lead);
  assert.equal(serialized.includes("Alex@Example.com"), false);
  assert.equal(serialized.includes("5615550100"), false);
  assert.equal(serialized.includes("steady"), false);
  assert.equal(serialized.includes("quiz_"), false);
  assert.equal(serialized.includes("?"), false);
  assert.equal(lead.data[0].action_source, "website");
  assert.equal(lead.data[0].event_source_url, "https://start.example.com/energy/quiz");
  assert.equal(lead.data[0].custom_data?.content_name, "energy-women");
  assert.equal("value" in (lead.data[0].custom_data ?? {}), false);
  assert.deepEqual(Object.keys(lead.data[0].custom_data ?? {}).sort(), ["content_name"]);
  assert.equal(lead.data[0].user_data.client_ip_address, "203.0.113.8");
  assert.equal(lead.data[0].user_data.client_user_agent, "TestAgent");
  assert.equal(lead.data[0].user_data.fbp, "fb.1.10.20");
  assert.deepEqual(lead.data[0].user_data.em, [sha("alex@example.com")]);
  assert.deepEqual(lead.data[0].user_data.fn, [sha("alex")]);
  assert.deepEqual(lead.data[0].user_data.zp, [sha("33431")]);

  const schedule = buildCapiBody({
    eventName: "Schedule",
    eventId: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee",
    origin: "https://start.example.com",
    pagePath: "/energy/result",
    contentName: "symptoms-tired",
    now: 1_700_000_000_000,
  });
  assert.ok(schedule);
  assert.equal(schedule.data[0].custom_data?.value, 150);
  assert.equal(schedule.data[0].custom_data?.currency, "USD");
  assert.equal(schedule.data[0].custom_data?.content_name, undefined);
  assert.equal(JSON.stringify(schedule).includes("tired"), false);
});

test("a schedule beacon ignores quiz answers and symptoms", () => {
  const parsed = readScheduleBeacon({
    eventId: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee",
    contentName: "energy-women",
    pagePath: "/energy/result",
    email: "a@example.com",
    answers: { quiz_goal: "steady-energy" },
    symptoms: "tired",
    conditions: "brain fog",
  });
  assert.ok(parsed);
  const serialized = JSON.stringify(parsed);
  assert.equal(serialized.includes("steady"), false);
  assert.equal(serialized.includes("tired"), false);
  assert.equal(serialized.includes("brain fog"), false);
  assert.equal(serialized.includes("quiz_"), false);
  assert.equal(readScheduleBeacon({ symptoms: "tired" }), null);
});

test("a missing CAPI token does not call Graph and is logged once", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const previousToken = process.env.META_CAPI_TOKEN;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  delete process.env.META_CAPI_TOKEN;
  resetCapiNotice();
  let calls = 0;
  const originalFetch = globalThis.fetch;
  const originalInfo = console.info;
  const logs: unknown[][] = [];
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("no");
  }) as typeof fetch;
  console.info = (...args: unknown[]) => {
    logs.push(args);
  };
  const event = {
    eventName: "Lead" as const,
    eventId: "11111111-2222-4333-8444-555555555555",
    origin: "https://start.example.com",
    pagePath: "/energy/quiz",
    cookieHeader: "yhhc_consent=accepted",
  };
  try {
    await sendMetaCapi(event);
    await sendMetaCapi({ ...event, eventName: "Schedule" });
  } finally {
    globalThis.fetch = originalFetch;
    console.info = originalInfo;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
    if (previousToken === undefined) delete process.env.META_CAPI_TOKEN;
    else process.env.META_CAPI_TOKEN = previousToken;
    resetCapiNotice();
  }
  assert.equal(calls, 0);
  assert.equal(logs.length, 1);
  assert.match(String(logs[0]?.[0]), /META_CAPI_TOKEN is unset/);
});

test("a set token posts to Graph v21 and stays out of the event data", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const previousToken = process.env.META_CAPI_TOKEN;
  const previousTest = process.env.META_TEST_EVENT_CODE;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  process.env.META_CAPI_TOKEN = "server-token-not-for-the-browser";
  process.env.META_TEST_EVENT_CODE = "TEST12345";
  resetCapiNotice();
  let url = "";
  let sent = "";
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    url = String(input);
    sent = String(init?.body ?? "");
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    await sendMetaCapi({
      eventName: "Schedule",
      eventId: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee",
      origin: "https://start.example.com",
      pagePath: "/energy/women",
      contentName: "energy-women",
      email: "a@example.com",
      cookieHeader: "yhhc_consent=accepted",
    });
  } finally {
    globalThis.fetch = originalFetch;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
    if (previousToken === undefined) delete process.env.META_CAPI_TOKEN;
    else process.env.META_CAPI_TOKEN = previousToken;
    if (previousTest === undefined) delete process.env.META_TEST_EVENT_CODE;
    else process.env.META_TEST_EVENT_CODE = previousTest;
    resetCapiNotice();
  }
  assert.equal(url, "https://graph.facebook.com/v21.0/4557979454491821/events");
  const body = JSON.parse(sent) as { access_token?: string; test_event_code?: string; data: Array<{ user_data: { em?: string[] } }> };
  assert.equal(body.access_token, "server-token-not-for-the-browser");
  assert.equal(body.test_event_code, "TEST12345");
  assert.equal(JSON.stringify(body.data).includes("server-token"), false);
  assert.equal(JSON.stringify(body.data).includes("a@example.com"), false);
  assert.deepEqual(body.data[0].user_data.em, [sha("a@example.com")]);
});

test("CAPI posts unless the visitor opted out or sent Global Privacy Control", async () => {
  const previousPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const previousToken = process.env.META_CAPI_TOKEN;
  process.env.NEXT_PUBLIC_META_PIXEL_ID = "4557979454491821";
  process.env.META_CAPI_TOKEN = "server-token-not-for-the-browser";
  resetCapiNotice();
  let calls = 0;
  const originalFetch = globalThis.fetch;
  const originalInfo = console.info;
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  console.info = () => undefined;
  const event = {
    eventName: "Lead" as const,
    eventId: "11111111-2222-4333-8444-555555555555",
    origin: "https://start.example.com",
    pagePath: "/energy/quiz",
  };
  try {
    await sendMetaCapi(event);
    await sendMetaCapi({ ...event, cookieHeader: "theme=sage" });
    await sendMetaCapi({ ...event, cookieHeader: "theme=sage; yhhc_consent=accepted" });
    assert.equal(calls, 3);
    await sendMetaCapi({ ...event, cookieHeader: "yhhc_consent=declined" });
    await sendMetaCapi({ ...event, cookieHeader: "yhhc_consent=accepted", gpc: "1" });
    await sendMetaCapi({ ...event, cookieHeader: null, gpc: "1" });
    assert.equal(calls, 3);
  } finally {
    globalThis.fetch = originalFetch;
    console.info = originalInfo;
    if (previousPixel === undefined) delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    else process.env.NEXT_PUBLIC_META_PIXEL_ID = previousPixel;
    if (previousToken === undefined) delete process.env.META_CAPI_TOKEN;
    else process.env.META_CAPI_TOKEN = previousToken;
    resetCapiNotice();
  }
});
