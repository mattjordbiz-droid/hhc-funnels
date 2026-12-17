import assert from "node:assert/strict";
import test from "node:test";
import {
  treatmentCta,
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
    page.ctaNote,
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
    for (const s of [page.eyebrow, page.title, page.sub, treatmentCta, page.ctaNote]) {
      assert.doesNotMatch(s, /\$\d/, slug + ": " + s);
    }
    assert.match(page.sub, /introductory call/, slug);
    // The price stays disclosed in the FAQ, with the credit line.
    assert.ok(
      page.faqs.some((f) => f.answer.includes("The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.")),
      slug,
    );
  }
});
