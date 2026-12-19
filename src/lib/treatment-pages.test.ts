import assert from "node:assert/strict";
import test from "node:test";
import {
  treatmentConsultCost,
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
  /\b(stem cells?|exosomes?|prp|peptides?|glp-?1|semaglutide|tirzepatide|ozempic|wegovy|mounjaro|zepbound|methylene blue|cbd|chelation|plaquex|eboo|ozone|lyme|testosterone|estradiol|progesterone|cure|guarantee|guaranteed|free|rn)\b|—|–/i;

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

test("five treatment pages exist with their own paths and tags", () => {
  assert.deepEqual(treatmentSlugs.sort(), ["bloodwork", "hormone-health", "iv-therapy", "lab-testing", "medical-weight-loss"]);
  for (const slug of treatmentSlugs) {
    assert.equal(treatmentPages[slug].path, `/${slug}`);
    assert.equal(treatmentPageTag(`/${slug}`), `page-${slug}`);
  }
  assert.equal(treatmentPageTag("/energy/women"), null);
});

test("treatment page copy follows the HHC and Google rules", () => {
  for (const slug of treatmentSlugs) {
    const text = visibleText(treatmentPages[slug]);
    assert.doesNotMatch(text, banned, slug);
    // Every $150 mention carries the credit line.
    const pieces = text.split("\n");
    for (const piece of pieces) {
      if (piece.includes("$150")) {
        assert.match(piece, /Your \$150 goes toward any treatment or bloodwork if you move ahead\./, `${slug}: ${piece}`);
      }
    }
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
    assert.equal(treatmentHeroNote, "Get a complimentary call with Liz Suarez to make sure this is the right treatment for you.");
    // The price is disclosed in How it begins and the closing section too.
    assert.equal(treatmentConsultCost, "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.");
    // The price stays disclosed in the FAQ, with the credit line.
    assert.ok(
      page.faqs.some((f) => f.answer.includes("The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.")),
      slug,
    );
  }
});

import { readFileSync } from "node:fs";

const componentText = [
  ...treatmentSlugs.map((slug) => visibleText(treatmentPages[slug])),
  treatmentCta,
  treatmentHeroNote,
  treatmentConsultCost,
].join("\n");

test("treatment pages have no team or 'we' framing", () => {
  assert.doesNotMatch(componentText, /\b(team|we|our|ours|us)\b/i);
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
  assert.match(iv, /complimentary call with Liz Suarez/i);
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

test("only the initial call is complimentary; the $150 consultation never is", () => {
  const strings: string[] = [treatmentCta, treatmentHeroNote, treatmentConsultCost, ...treatmentSteps.flatMap((s) => [s.title, s.body])];
  const walk = (v: unknown) => {
    if (typeof v === "string") strings.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  for (const slug of treatmentSlugs) walk(treatmentPages[slug]);
  const all = strings.join("\n");
  assert.doesNotMatch(all, /\bfree\b/i);
  for (const m of all.matchAll(/complimentary/gi)) {
    assert.match(all.slice(m.index, m.index + 18), /^complimentary call/i, all.slice(Math.max(0, m.index - 60), m.index + 40));
  }
  for (const s of strings.filter((x) => x.includes("$150"))) assert.doesNotMatch(s, /free|complimentary|no cost/i, s);
  assert.equal(treatmentSteps[0].title, "Request a complimentary call");
  assert.match(treatmentSteps[1].title, /full virtual consultation/i);
  assert.match(treatmentSteps[1].body, /If you decide to move forward/);
  assert.ok(treatmentSteps[1].body.includes("The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead."));
});
