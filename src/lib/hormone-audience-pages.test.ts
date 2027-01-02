import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { adsTreatmentPages } from "../config/ads-treatment-pages";
import { treatmentPageTag, treatmentPages } from "../config/treatment-pages";
import { indexablePaths } from "./indexing";
import { ghlUpsertBody, parseSafeLead } from "./lead-pipe";

const banned =
  /hormone replacement therapy|\bHRT\b|prescri|peptid|\bBPC\b|PT-141|compounded|ozempic|semaglutide|tirzepatide|research use only|testosterone|\bTRT\b|estrogen|estradiol|progesterone|bioidentical|pellet|\blow[ -]t\b/i;
const style = /—|–|\b(team|RN)\b|\$150|\brestor\w*|\bguarantee\w*|won.t harm you/i;

const pages = [
  { page: adsTreatmentPages.hormonesWomen, path: "/hormones-women", tag: "page-hormones-women-ads", audience: "women", key: "hormonesWomen" },
  { page: adsTreatmentPages.hormonesMen, path: "/hormones-men", tag: "page-hormones-men-ads", audience: "men", key: "hormonesMen" },
] as const;

test("audience hormone pages are separate noindex routes with their own tags", () => {
  for (const { page, path, tag, audience, key } of pages) {
    assert.equal(page.path, path);
    assert.equal(page.pageTag, tag);
    assert.equal(page.contentName, tag);
    assert.equal(page.contactAudience, audience);
    assert.equal(page.slug, "hormone-health");
    const src = readFileSync(new URL("../app/(site)" + path + "/page.tsx", import.meta.url), "utf8");
    assert.match(src, /robots: \{ index: false, follow: false \}/);
    assert.ok(src.includes("adsTreatmentPages." + key));
    assert.ok(src.includes("<TreatmentLanding page={page} />"));
    assert.equal((indexablePaths as readonly string[]).includes(path), false);
  }
});

test("audience hormone pages change only audience-specific fields", () => {
  const base = adsTreatmentPages.hormones;
  const allowed = new Set(["path", "pageTag", "contentName", "contactAudience", "metaTitle", "metaDescription", "eyebrow", "title", "sub", "approach", "faqs"]);
  for (const { page } of pages) {
    const a = base as unknown as Record<string, unknown>;
    const b = page as unknown as Record<string, unknown>;
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!allowed.has(key)) assert.deepEqual(b[key], a[key], page.path + " " + key);
    }
    assert.notEqual(page.approach[0], base.approach[0]);
    assert.deepEqual(page.approach.slice(1), base.approach.slice(1));
    assert.deepEqual(page.faqs.slice(0, base.faqs.length), base.faqs);
    assert.equal(page.faqs.length, base.faqs.length + 1);
    assert.equal(page.related, undefined);
    const text = JSON.stringify(page);
    assert.doesNotMatch(text, banned, page.path);
    assert.doesNotMatch(text, style, page.path);
  }
  assert.equal(base.path, "/hormones");
  assert.equal(base.title, "Hormone health, looked at in full.");
  assert.equal(base.contactAudience, "neutral");
  assert.equal(treatmentPages["hormone-health"].related?.href, "/peptide-therapy");
});

test("audience hormone page leads keep their audience and distinct tag", () => {
  for (const { page, path, tag, audience } of pages) {
    assert.equal(treatmentPageTag(path), tag);
    assert.equal(treatmentPageTag(path + "/"), tag);
    const parsed = parseSafeLead({
      firstName: "HHC Test",
      email: "hhc-test@example.com",
      phone: "(561) 555-0100",
      angle: page.quiz,
      audience: page.contactAudience,
      quizComplete: false,
      attribution: { utm_source: "google", landing_path: path },
    });
    assert.equal(parsed.ok, true);
    if (!parsed.ok) continue;
    assert.equal(parsed.lead.audience, audience);
    const tags = ghlUpsertBody(parsed.lead, "loc").tags;
    assert.ok(tags.includes(tag));
    assert.equal(tags.includes("page-hormones-ads"), false);
    assert.equal(tags.includes("page-hormone-health"), false);
  }
  assert.equal(treatmentPageTag("/hormones"), "page-hormones-ads");
});
