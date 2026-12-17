import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { concierge, conciergeCta, conciergePageTag, conciergePath, conciergeQuizHref } from "../config/concierge-page";
import { ghlUpsertBody, leadTags, parseSafeLead } from "./lead-pipe";

const banned =
  /\b(stem cells?|exosomes?|prp|peptides?|glp-?1|semaglutide|tirzepatide|ozempic|wegovy|mounjaro|zepbound|methylene blue|cbd|chelation|plaquex|eboo|ozone|lyme|testosterone|estradiol|progesterone|cure|cures|guarantee|guaranteed|free|rn|testimonial|testimonials)\b|—|–|\$[0-9,]{4,}/i;

const text = JSON.stringify(concierge);

test("concierge copy follows the HHC rules", () => {
  assert.doesNotMatch(text, banned);
  assert.doesNotMatch(text, /\bcolou?r|optimise|personalise/i);
  const strings: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") strings.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(concierge);
  const mentions = strings.filter((s) => s.includes("$150"));
  assert.ok(mentions.length > 0);
  for (const s of mentions) {
    assert.match(s, /Your \$150 goes toward any treatment or bloodwork if you move ahead\./, s);
  }
});

test("membership pricing is left off by default", () => {
  assert.match(concierge.membershipLine, /discussed on your consult/);
});

test("concierge CTA goes to the existing quiz", () => {
  assert.match(conciergeQuizHref, /^\/energy\/quiz\?/);
});

test("a lead that landed on /concierge gets the page-concierge tag", () => {
  const parsed = parseSafeLead({
    firstName: "HHC Test",
    email: "hhc-test@example.com",
    phone: "(561) 555-0100",
    angle: "energy",
    audience: "neutral",
    quizComplete: true,
    attribution: { landing_path: `${conciergePath}/` },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.ok(leadTags(parsed.lead).includes(conciergePageTag));
  assert.ok(ghlUpsertBody(parsed.lead, "loc").tags.includes("page-concierge"));
  const other = parseSafeLead({
    firstName: "HHC Test",
    email: "hhc-test@example.com",
    phone: "(561) 555-0100",
    angle: "energy",
    audience: "neutral",
    attribution: { landing_path: "/energy" },
  });
  if (other.ok) assert.ok(!leadTags(other.lead).includes(conciergePageTag));
});

test("concierge page is noindex", () => {
  const src = readFileSync(new URL("../app/(site)/concierge/page.tsx", import.meta.url), "utf8");
  assert.match(src, /robots: \{ index: false, follow: false \}/);
});

test("concierge hero leads with the introductory call and does not show the price", () => {
  const hero = [concierge.eyebrow, concierge.title, concierge.sub, conciergeCta, concierge.heroNote, ...concierge.heroFacts];
  for (const s of hero) assert.doesNotMatch(s, /\$\d|\bprice|\bcost/i, s);
  assert.match(concierge.heroNote, /introductory call/);
  assert.match(concierge.heroNote, /see how we can help/);
  // The price stays disclosed further down, with the credit line.
  assert.match(concierge.faqs.map((f) => f.answer).join("\n"), /The consult is \$150 and virtual\. Your \$150 goes toward any treatment or bloodwork if you move ahead\./);
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  const start = landing.indexOf('id="hero"');
  const heroSection = landing.slice(start, landing.indexOf("</section>", start));
  assert.ok(start >= 0 && heroSection.length > 0);
  assert.doesNotMatch(heroSection, /consultCost|\$150/);
});
