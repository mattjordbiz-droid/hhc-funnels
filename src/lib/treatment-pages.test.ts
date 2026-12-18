import assert from "node:assert/strict";
import test from "node:test";
import {
  treatmentConsultCost,
  treatmentCta,
  treatmentHeroNote,
  treatmentPages,
  treatmentPageTag,
  treatmentQuizHref,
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

test("treatment pages route into the right quiz", () => {
  assert.match(treatmentQuizHref(treatmentPages["medical-weight-loss"]), /^\/weight-loss\/quiz\?/);
  assert.match(treatmentQuizHref(treatmentPages["iv-therapy"]), /^\/energy\/quiz\?/);
  assert.match(treatmentQuizHref(treatmentPages["hormone-health"]), /audience=women/);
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
    assert.match(page.sub, /introductory call/, slug);
    assert.equal(treatmentCta, "Request an introductory call");
    assert.match(treatmentHeroNote, /Start with an introductory call\. Liz Suarez will get to know you and see how she can help\./);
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
  assert.match(iv, /virtual introductory call/i);
});

test("treatment pages make no response-time or free claims and use US spelling", () => {
  assert.doesNotMatch(
    componentText,
    /24\/7|24 hours|around the clock|anytime|always (available|reachable)|within (an?|one|\d+)\s*(minutes?|hours?)|same[- ]day|right away|immediately|\b(complimentary|no obligation)\b/i,
  );
  assert.doesNotMatch(componentText, /\bcolou?r|optimise|personalise|organised?\b/i);
  // No direct-access claim on these pages, so no 911 note is required.
  assert.doesNotMatch(componentText, /direct (phone|access)/i);
});

test("treatment pages are noindex and keep the quiz routing and page tag", () => {
  for (const slug of treatmentSlugs) {
    const src = readFileSync(new URL(`../app/(site)/${slug}/page.tsx`, import.meta.url), "utf8");
    assert.match(src, /robots: \{ index: false, follow: false \}/, slug);
    assert.match(treatmentQuizHref(treatmentPages[slug]), new RegExp(`from=${slug}$`), slug);
  }
  assert.match(treatmentQuizHref(treatmentPages["medical-weight-loss"]), /^\/weight-loss\/quiz\?/);
  for (const slug of ["iv-therapy", "bloodwork", "hormone-health", "lab-testing"] as const) {
    assert.match(treatmentQuizHref(treatmentPages[slug]), /^\/energy\/quiz\?/, slug);
  }
});
