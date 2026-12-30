import assert from "node:assert/strict";
import test from "node:test";
import {
  treatmentCta,
  treatmentHeroNote,
  treatmentPages,
  treatmentPageTag,
  treatmentRequestHref,
  treatmentSlugs,
  treatmentSteps,
} from "../config/treatment-pages";
import { ghlUpsertBody, parseSafeLead } from "./lead-pipe";

const banned =
  /\b(stem cells?|prp|semaglutide|tirzepatide|wegovy|mounjaro|zepbound|nad|testosterone|estradiol|progesterone|cure|guarantee|guaranteed|free|rn)\b|—|–/i;

function visibleText(page: (typeof treatmentPages)[keyof typeof treatmentPages]) {
  return [
    page.metaTitle,
    page.metaDescription,
    page.eyebrow,
    page.notice ?? "",
    page.title,
    page.sub,
    page.offersTitle,
    ...page.offers.flatMap((o) => [o.title, o.body]),
    page.approachTitle,
    ...page.approach,
    page.whyTitle,
    ...page.why.flatMap((w) => [w.title, w.body]),
    ...page.faqs.flatMap((f) => [f.question, f.answer]),
    page.finalTitle,
    page.finalBody,
    ...treatmentSteps.flatMap((s) => [s.title, s.body]),
  ].join("\n");
}

test("seven treatment pages exist with their own paths and tags", () => {
  assert.deepEqual(treatmentSlugs.sort(), ["bloodwork", "hormone-health", "iv-therapy", "lab-testing", "lyme-disease", "medical-weight-loss", "peptide-therapy"]);
  for (const slug of treatmentSlugs) {
    assert.equal(treatmentPages[slug].path, `/${slug}`);
    assert.equal(treatmentPageTag(`/${slug}`), `page-${slug}`);
  }
  assert.equal(treatmentPageTag("/energy/women"), null);
});

test("treatment page copy follows the HHC and Google rules", () => {
  for (const slug of treatmentSlugs) {
    const text = visibleText(treatmentPages[slug]);
    // Matthew (29 Dec 2026): /medical-weight-loss names compounded semaglutide and tirzepatide.
    const checked = slug === "medical-weight-loss"
      ? text.replace(/compounded (semaglutide|tirzepatide)/gi, "compounded GLP-1")
      : text;
    assert.doesNotMatch(checked, banned, slug);
    // No $150 consult price anywhere on the treatment pages (Matthew, 19 Dec 2026).
    assert.doesNotMatch(text, /\$150|\b150\b|goes toward/i, slug);
  }
});

test("treatment page CTAs scroll to the contact form on the page, not a quiz", () => {
  assert.equal(treatmentRequestHref, "#request-call");
  const landing = readFileSync(new URL("../components/treatment-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing, /\/energy\/quiz|\/weight-loss\/quiz|quizHref/);
  assert.match(landing, /id="request-call"/);
  assert.match(landing, /<ContactRequestForm/);
});

test("a lead that landed on a treatment page gets that page tag", () => {
  const parsed = parseSafeLead({
    firstName: "HHC Test",
    email: "hhc-test@example.com",
    phone: "(561) 555-0100",
    angle: "energy",
    audience: "neutral",
    quizComplete: true,
    attribution: { utm_source: "google", landing_path: "/iv-therapy" },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const tags = ghlUpsertBody(parsed.lead, "loc").tags;
  assert.ok(tags.includes("page-iv-therapy"));
  assert.ok(tags.includes("src-google"));
});

test("treatment page heroes lead with the introductory call and do not show the price", () => {
  for (const slug of treatmentSlugs) {
    const page = treatmentPages[slug];
    for (const s of [page.eyebrow, page.title, page.sub, treatmentCta, treatmentHeroNote, ...page.heroFacts]) {
      assert.doesNotMatch(s, /\$\d/, slug + ": " + s);
    }
    assert.match(page.sub, /complimentary call/, slug);
    assert.equal(treatmentCta, "Request a complimentary call");
    assert.equal(treatmentHeroNote, "Book a complimentary discovery call. A staff member will talk through your goals, explain what we have to offer, and together we will decide if our concierge practice is the right fit for you. This is not a medical consultation.");
    assert.match(page.sub, /staff member/, slug);
    assert.doesNotMatch(visibleText(page), /\$150/, slug);
  }
});

import { readFileSync } from "node:fs";

const componentText = [
  ...treatmentSlugs.map((slug) => visibleText(treatmentPages[slug])),
  treatmentCta,
  treatmentHeroNote,
].join("\n");

test("treatment pages use only approved concierge wording, with no other team or 'we' framing", () => {
  const filtered = componentText.replace(/your physician and Liz, your concierge practitioner,|your concierge practitioner|our concierge staff|our concierge services|our physician|physician and concierge practitioner|explain what we have to offer, and together we will decide if our concierge practice/gi, "");
  assert.doesNotMatch(filtered, /\b(team|we|our|ours|us)\b/i);
  assert.doesNotMatch(componentText, /\bwe'(re|ll|ve)\b/i);
  const landing = readFileSync(new URL("../components/treatment-landing.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing, /What we offer|Our approach|Why we|waitingRoom|withWoman/);
});

test("treatment pages keep Boca Raton only for in-person IV therapy", () => {
  for (const slug of treatmentSlugs) {
    const page = treatmentPages[slug];
    const text = visibleText(page);
    assert.doesNotMatch(text, /\b(clinic|waiting room|visit us|come in|three-hour|in[- ]clinic)\b/i, slug);
    if (slug !== "iv-therapy") assert.doesNotMatch(text, /boca/i, slug);
  }
  const iv = visibleText(treatmentPages["iv-therapy"]);
  assert.match(iv, /Boca Raton/);
  assert.match(iv, /complimentary call with a staff member/i);
});

test("treatment pages make no response-time or free claims and use US spelling", () => {
  assert.doesNotMatch(
    componentText,
    /24\/7|24 hours|around the clock|anytime|always (available|reachable)|within (an?|one|\d+)\s*(minutes?|hours?)|same[- ]day|right away|immediately|\bno obligation\b/i,
  );
  assert.doesNotMatch(componentText, /\bcolou?r|optimise|personalise|organised?\b/i);
  // No direct-access claim on these pages, so no 911 note is required.
  assert.doesNotMatch(componentText, /direct (phone|access)/i);
});

test("treatment pages are noindex and keep the page tag", () => {
  for (const slug of treatmentSlugs) {
    const src = readFileSync(new URL(`../app/(site)/${slug}/page.tsx`, import.meta.url), "utf8");
    assert.match(src, /robots: \{ index: false, follow: false \}/, slug);
    assert.equal(treatmentPageTag(`/${slug}/`), `page-${slug}`);
  }
});

test("only the initial call is complimentary; treatment pages show no $150 consult", () => {
  const strings: string[] = [treatmentCta, treatmentHeroNote, ...treatmentSteps.flatMap((s) => [s.title, s.body])];
  const walk = (v: unknown) => {
    if (typeof v === "string") strings.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  for (const slug of treatmentSlugs) walk(treatmentPages[slug]);
  const all = strings.join("\n");
  assert.doesNotMatch(all, /\bfree\b/i);
  for (const m of all.matchAll(/complimentary/gi)) {
    assert.match(all.slice(m.index, m.index + 28), /^complimentary (concierge |discovery )?call/i, all.slice(Math.max(0, m.index - 60), m.index + 40));
  }
  assert.equal(strings.filter((x) => x.includes("$150") || /\b150\b/.test(x)).length, 0);
  assert.doesNotMatch(all, /goes toward/i);
  const landing = readFileSync(new URL("../components/treatment-landing.tsx", import.meta.url), "utf8");
  const form = readFileSync(new URL("../components/contact-request-form.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(landing + form, /\$150|ConsultCost/);
  assert.deepEqual(treatmentSteps.map((x) => x.title), ["Request a complimentary call", "A complimentary call with a staff member", "Move forward at your own pace"]);
  for (const slug of treatmentSlugs) {
    const cost = treatmentPages[slug].faqs.find((f) => /cost/i.test(f.question));
    assert.ok(cost, slug);
    assert.match(cost!.answer, /complimentary/i, slug);
    assert.match(cost!.answer, /consultation is included/, slug);
  }
});
