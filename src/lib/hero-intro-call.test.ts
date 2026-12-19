import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { site } from "../config/site";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const noFree = /\bfree\b|no obligation|complimentary|no cost|no-cost/i;

test("funnel landing hero CTA and note sell the introductory call without a price", () => {
  for (const s of [site.landingCta, site.landingHeroNote]) {
    assert.doesNotMatch(s, /\$\d/, s);
    assert.doesNotMatch(s, noFree, s);
  }
  assert.match(site.landingCta, /see how liz can help/i);
  assert.match(site.landingHeroNote, /introductory call/i);
  const landing = read("../components/landing-page.tsx");
  assert.match(landing, /\{site\.landingHeroNote\}/);
  const start = landing.indexOf('id="hero"');
  assert.ok(start >= 0);
  assert.doesNotMatch(landing.slice(start, landing.indexOf("</section>", start)), /\$150/);
});

test("video arm hero does not show the price, and its FAQ still discloses it with the credit line", async () => {
  const arm = read("../components/video-arm.tsx");
  const hero = arm.slice(arm.indexOf("<h1"), arm.indexOf("<div className=\"relative mt-6"));
  assert.doesNotMatch(hero, /\$150/);
  assert.match(hero, /introductory call/);
  const { quizResultFaqs } = await import("./direct-quiz");
  assert.ok(
    quizResultFaqs().some((f) =>
      f.answer.includes("The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead."),
    ),
  );
});
