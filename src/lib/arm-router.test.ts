import assert from "node:assert/strict";
import test from "node:test";
import { parseTestArm, pickArm, resolveGoRequest, type TestArm } from "./arm-router";
import { testArms } from "./test-arms";

test("an inactive router returns the current funnel and drops the arm", () => {
  assert.equal(testArms.routerActive, false);
  const search = new URLSearchParams("utm_source=facebook&fbclid=abc&gclid=g1&variant=video&quiz_goal=hidden");
  const result = resolveGoRequest({
    active: false,
    key: "energy/women",
    cookie: "video",
    randomValue: 0.01,
    searchParams: search,
  });
  assert.equal(result.pathname, "/energy/women");
  assert.equal(result.arm, null);
  assert.equal(result.setCookie, null);
  const params = new URLSearchParams(result.search);
  assert.equal(params.get("utm_source"), "facebook");
  assert.equal(params.get("fbclid"), "abc");
  assert.equal(params.get("gclid"), "g1");
  assert.equal(params.has("variant"), false);
  assert.equal(params.has("quiz_goal"), false);
});

test("an active router splits one third each and sticks to the cookie", () => {
  assert.equal(pickArm(0), "quiz");
  assert.equal(pickArm(0.34), "pay");
  assert.equal(pickArm(0.67), "video");
  const counts: Record<TestArm, number> = { quiz: 0, pay: 0, video: 0 };
  for (let i = 0; i < 300; i++) counts[pickArm(i / 300)] += 1;
  assert.equal(counts.quiz, 100);
  assert.equal(counts.pay, 100);
  assert.equal(counts.video, 100);

  const first = resolveGoRequest({
    active: true,
    key: "weight-loss/men",
    cookie: null,
    randomValue: 0.9,
    searchParams: new URLSearchParams("utm_campaign=spring&fbclid=f1"),
  });
  assert.equal(first.arm, "video");
  assert.equal(first.setCookie, "video");
  assert.equal(first.pathname, "/video/weight-loss/men");
  assert.equal(new URLSearchParams(first.search).get("variant"), "video");
  assert.equal(new URLSearchParams(first.search).get("fbclid"), "f1");

  const again = resolveGoRequest({
    active: true,
    key: "weight-loss/men",
    cookie: "video",
    randomValue: 0.01,
    searchParams: new URLSearchParams("utm_campaign=spring"),
  });
  assert.equal(again.arm, "video");
  assert.equal(again.setCookie, null);
  assert.equal(again.pathname, "/video/weight-loss/men");
  assert.equal(parseTestArm("pay"), "pay");
  assert.equal(parseTestArm("page"), null);
});
