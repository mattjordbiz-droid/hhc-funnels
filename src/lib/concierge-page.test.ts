import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { concierge, conciergeCta, conciergePageTag, conciergePath, conciergeRequestHref } from "../config/concierge-page";
import { ghlUpsertBody, leadTags, parseSafeLead } from "./lead-pipe";

const banned =
  /\b(stem cells?|exosomes?|prp|glp-?1|semaglutide|tirzepatide|ozempic|wegovy|mounjaro|zepbound|methylene blue|cbd|chelation|plaquex|nad|ozone|testosterone|estradiol|progesterone|cure|cures|guarantee|guaranteed|free|rn|testimonial|testimonials)\b|—|–|\$[0-9,]{4,}/i;

const text = JSON.stringify(concierge);

test("concierge copy follows the HHC rules", () => {
  assert.doesNotMatch(text, banned);
  // Matthew (29 Dec 2026): Lyme disease is allowed only in the testing item under concierge care.
  const withoutLymeItem = JSON.stringify({
    ...concierge,
    includes: concierge.includes.filter((item) => item.href !== "/lyme-disease"),
  });
  assert.doesNotMatch(withoutLymeItem, /\blyme\b/i);
  assert.doesNotMatch(text, /\bcolou?r|optimise|personalise/i);
  const strings: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") strings.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(concierge);
  assert.equal(strings.filter((s) => s.includes("$150") || /\b150\b/.test(s)).length, 0);
});

test("membership pricing is left off by default", () => {
  assert.match(concierge.membershipLine, /discussed with Liz/);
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
  assert.match(concierge.heroNote, /complimentary (concierge |discovery )?call/);
  assert.equal(concierge.heroNote, "Book a complimentary discovery call. A staff member will talk through your goals, explain what we have to offer, and together we will decide if our concierge practice is the right fit for you. This is not a medical consultation.");
  // No $150 consult price anywhere on /concierge (Matthew, 19 Dec 2026).
  assert.doesNotMatch(conciergeStrings.join("\n"), /\$150|\b150\b/);
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  const start = landing.indexOf('id="hero"');
  const heroSection = landing.slice(start, landing.indexOf("</section>", start));
  assert.ok(start >= 0 && heroSection.length > 0);
  assert.doesNotMatch(heroSection, /\$150/);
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
  assert.match(concierge.heroNote, /right (fit )?for you/);
});

test("concierge page has zero $150 consult mentions", () => {
  assert.equal(conciergeStrings.filter((s) => s.includes("$150") || /\b150\b/.test(s)).length, 0);
  assert.doesNotMatch(conciergeStrings.join("\n"), /goes toward/i);
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  const page = readFileSync(new URL("../app/(site)/concierge/page.tsx", import.meta.url), "utf8");
  const form = readFileSync(new URL("../components/contact-request-form.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing + page + form, /\$150|consultCost/);
  // Cost FAQ answers honestly without a price.
  const cost = concierge.faqs.find((f) => /cost/i.test(f.question));
  assert.ok(cost);
  assert.match(cost!.answer, /complimentary/i);
  assert.match(cost!.answer, /consultation is included/);
  assert.deepEqual(concierge.steps.map((x) => x.title), ["Request a complimentary call", "A complimentary call with a staff member", "Move forward at your own pace"]);
});

test("concierge copy uses only approved concierge wording, with no other team or 'we' framing", () => {
  const filtered = allCopy.replace(/your physician and Liz, your concierge practitioner,|your concierge practitioner|our concierge staff|our concierge services|our physician|physician and concierge practitioner|explain what we have to offer, and together we will decide if our concierge practice/gi, "");
  assert.doesNotMatch(filtered, /\b(team|we|our|ours|us)\b/i);
  assert.doesNotMatch(allCopy, /\bwe'(re|ll|ve)\b/i);
});

test("concierge copy has no in-clinic framing and offers virtual or in-person care", () => {
  assert.doesNotMatch(
    allCopy,
    /\b(in[- ]clinic|clinic|waiting room|visit us|come in|three-hour|drive|boca|office|directions)\b/i,
  );
  // Liz (25 Dec 2026): not virtual-only; virtual or in-person care.
  assert.match(allCopy, /virtual or in-person care/i);
  assert.doesNotMatch(allCopy, /brick[- ]and[- ]mortar/i);
  assert.doesNotMatch(allCopy, /virtual care|virtual concierge|wherever you are|by video/i);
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
    assert.match(allCopy.slice(m.index, m.index + 28), /^complimentary (concierge |discovery )?call/i, allCopy.slice(Math.max(0, m.index - 60), m.index + 40));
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
    "Liz Suarez, your concierge practitioner, works with you one on one and provides virtual or in-person care, tailored to your goals under the direct oversight of our physician. Members get her direct phone number and can text her when they need her.",
  );
  assert.deepEqual([...concierge.heroFacts], ["Direct access for members", "Virtual or in-person care", "Physician-overseen care", "One on one with Liz"]);
  const page = readFileSync(new URL("../app/(site)/concierge/page.tsx", import.meta.url), "utf8");
  const landing = readFileSync(new URL("../components/concierge-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page + landing, /searchParams|concierge-heroes|hero-draft/);
});
