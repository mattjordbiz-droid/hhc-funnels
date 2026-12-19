import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { concierge, conciergeCta, conciergePageTag, conciergePath, conciergeRequestHref } from "../config/concierge-page";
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

test("concierge CTA scrolls to the contact form on the page, not a quiz", () => {
  assert.equal(conciergeRequestHref, "#request-call");
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing, /\/energy\/quiz|\/weight-loss\/quiz|quizHref/);
  assert.match(landing, /id="request-call"/);
  assert.match(landing, /<ContactRequestForm /);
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
  assert.match(concierge.heroNote, /complimentary call/);
  assert.equal(concierge.heroNote, "Get a complimentary call with Liz Suarez to make sure concierge care is the right fit for you.");
  // The price stays disclosed further down, with the credit line.
  assert.match(concierge.faqs.map((f) => f.answer).join("\n"), /The consult is \$150 and virtual\. Your \$150 goes toward any treatment or bloodwork if you move ahead\./);
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  const start = landing.indexOf('id="hero"');
  const heroSection = landing.slice(start, landing.indexOf("</section>", start));
  assert.ok(start >= 0 && heroSection.length > 0);
  assert.doesNotMatch(heroSection, /consultCost|\$150/);
});

const conciergeStrings = (() => {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(concierge);
  return out;
})();
const allCopy = conciergeStrings.join("\n");

test("concierge hero has no price and keeps the introductory call CTA", () => {
  assert.equal(conciergeCta, "Request a complimentary call");
  const hero = [concierge.eyebrow, concierge.title, concierge.sub, conciergeCta, concierge.heroNote, ...concierge.heroFacts].join("\n");
  assert.doesNotMatch(hero, /\$150/);
  assert.match(concierge.heroNote, /right fit for you/);
});

test("every concierge $150 mention keeps the credit line", () => {
  const mentions = conciergeStrings.filter((s) => s.includes("$150"));
  assert.ok(mentions.length >= 1);
  for (const s of mentions) {
    assert.ok(s.includes("Your $150 goes toward any treatment or bloodwork if you move ahead."), s);
  }
  // Disclosed lower down: FAQ and the steps and closing sections.
  assert.ok(concierge.faqs.some((f) => f.answer.includes("$150")));
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  assert.ok((landing.match(/\{concierge\.consultCost\}/g) ?? []).length >= 2);
});

test("concierge copy has no team or 'we' framing", () => {
  assert.doesNotMatch(allCopy, /\b(team|we|our|ours|us)\b/i);
  assert.doesNotMatch(allCopy, /\bwe'(re|ll|ve)\b/i);
});

test("concierge copy has no in-clinic or local-only framing", () => {
  assert.doesNotMatch(
    allCopy,
    /\b(in[- ]clinic|clinic|waiting room|visit us|come in|in person|in-person|three-hour|drive|boca|office|directions)\b/i,
  );
  assert.match(allCopy, /virtual/i);
  assert.match(allCopy, /wherever you are/i);
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing, /waitingRoom|withWoman|clinic/i);
});

test("concierge copy leads with direct access to Liz", () => {
  assert.match(concierge.title, /only a text away/i);
  assert.match(allCopy, /direct phone number/);
  assert.match(allCopy, /text her when they need her/);
});

test("concierge copy says direct access isn't for emergencies", () => {
  assert.match(allCopy, /isn't for emergencies\. If you have a medical emergency, call 911\./);
  assert.ok(concierge.faqs.some((f) => /call 911/.test(f.answer)));
});

test("concierge copy makes no response-time, 24/7, or emergency-care promise", () => {
  assert.doesNotMatch(
    allCopy,
    /24\/7|24 hours|around the clock|anytime|any time|always (available|reachable)|within (an?|one|\d+)\s*(minutes?|hours?|business day)|same[- ]day|respon(d|se) (time|within)|right away|immediately|emergency care|urgent care/i,
  );
  assert.doesNotMatch(allCopy, /\b(free|no obligation|no cost)\b/i);
  // Only the initial call with Liz is complimentary. The $150 consultation never is.
  for (const m of allCopy.matchAll(/complimentary/gi)) {
    assert.match(allCopy.slice(m.index, m.index + 18), /^complimentary call/i, allCopy.slice(Math.max(0, m.index - 60), m.index + 40));
  }
  for (const s of conciergeStrings.filter((x) => x.includes("$150"))) {
    assert.doesNotMatch(s, /free|complimentary|no cost/i, s);
  }
});


// Draft A is the locked-in production hero; the preview switch is gone.
test("concierge hero is Draft A and the preview query param is removed", () => {
  assert.equal(concierge.title, "A personal practitioner, only a text away.");
  assert.equal(
    concierge.sub,
    "Members get Liz Suarez's direct phone number and can text her when they need her. Virtual concierge care, from wherever you are.",
  );
  assert.deepEqual([...concierge.heroFacts], ["Direct access for members", "Text Liz when you need her", "Consult by video", "One on one with Liz"]);
  const page = readFileSync(new URL("../app/(site)/concierge/page.tsx", import.meta.url), "utf8");
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page + landing, /searchParams|concierge-heroes|hero-draft/);
});
