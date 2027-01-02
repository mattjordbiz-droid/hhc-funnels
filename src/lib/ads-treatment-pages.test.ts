import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { adsTreatmentPages } from "../config/ads-treatment-pages";
import { treatmentPages, treatmentPageTag } from "../config/treatment-pages";
import { indexablePaths } from "./indexing";
import { ghlUpsertBody, parseSafeLead } from "./lead-pipe";

const common = /ozempic|semaglutide|tirzepatide|compounded|research use only|prescri|—|won.t harm you/i;
const hormoneExtra = /hormone replacement therapy|peptid|BPC|PT-141/i;
const srcRoot = fileURLToPath(new URL("../", import.meta.url));

const variants = [
  { page: adsTreatmentPages.weightLoss, original: treatmentPages["medical-weight-loss"], path: "/personalized-weight-loss", tag: "page-weight-loss-ads" },
  { page: adsTreatmentPages.hormones, original: treatmentPages["hormone-health"], path: "/hormones", tag: "page-hormones-ads" },
] as const;

test("ads-only variants have their own noindex routes, outside the sitemap", () => {
  for (const { page, path, tag } of variants) {
    assert.equal(page.path, path);
    assert.equal(page.pageTag, tag);
    assert.equal(page.contentName, tag);
    const route = readFileSync(join(srcRoot, "app", "(site)", path.slice(1), "page.tsx"), "utf8");
    assert.match(route, /robots: \{ index: false, follow: false \}/);
    assert.match(route, /adsTreatmentPages\./);
    assert.match(route, /<TreatmentLanding page=\{page\} \/>/);
    assert.equal((indexablePaths as readonly string[]).includes(path), false, path);
  }
  // The older /weight-loss page is a separate, existing route.
  assert.equal(existsSync(join(srcRoot, "app", "(site)", "weight-loss", "page.tsx")), true);
});

test("ads-only variants contain none of the removed drug terms", () => {
  for (const { page } of variants) {
    assert.doesNotMatch(JSON.stringify(page), common, page.path);
    assert.doesNotMatch(page.metaTitle, common, page.path);
  }
  assert.doesNotMatch(JSON.stringify(adsTreatmentPages.hormones), hormoneExtra);
  assert.equal(adsTreatmentPages.weightLoss.trustNote, undefined);
  assert.equal(adsTreatmentPages.hormones.related, undefined);
  assert.match(JSON.stringify(adsTreatmentPages.weightLoss), /We offer GLP-1 medications, with more than one option/);
});

test("ads-only variants change only the requested copy and leave original data separate", () => {
  const allowed: Record<string, string[]> = {
    "/personalized-weight-loss": ["path", "pageTag", "contentName", "metaDescription", "offers", "trustNote", "approach", "faqs"],
    "/hormones": ["path", "contactAudience", "pageTag", "contentName", "metaTitle", "title", "metaDescription", "sub", "offers", "approach", "related", "faqs"],
  };
  for (const { page, original, path } of variants) {
    const a = original as unknown as Record<string, unknown>;
    const b = page as unknown as Record<string, unknown>;
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!allowed[path].includes(key)) assert.deepEqual(b[key], a[key], path + " " + key);
    }
    assert.notEqual(page.offers, original.offers);
    assert.notEqual(page.faqs, original.faqs);
    assert.deepEqual(page.approach[0], original.approach[0]);
  }
  assert.deepEqual(
    adsTreatmentPages.weightLoss.offers.find((o) => o.title === "A tailored, monitored plan"),
    treatmentPages["medical-weight-loss"].offers.find((o) => o.title === "A tailored, monitored plan"),
  );
  assert.equal(
    adsTreatmentPages.hormones.faqs.find((f) => f.question === "Will I start treatment right away?")?.answer,
    treatmentPages["hormone-health"].faqs.find((f) => f.question === "Will I be prescribed something?")?.answer,
  );
  assert.match(JSON.stringify(treatmentPages["medical-weight-loss"]), /Ozempic/);
  assert.equal(treatmentPages["hormone-health"].related?.href, "/peptide-therapy");
});

test("leads from ads-only variants get distinct page tags", () => {
  for (const { page, original, path, tag } of variants) {
    assert.equal(treatmentPageTag(path + "/"), tag);
    assert.equal(treatmentPageTag(original.path), original.pageTag);
    const parsed = parseSafeLead({
      firstName: "HHC Test",
      email: "hhc-test@example.com",
      phone: "(561) 555-0100",
      angle: page.quiz,
      audience: "neutral",
      quizComplete: false,
      attribution: { utm_source: "google", landing_path: path },
    });
    assert.equal(parsed.ok, true);
    if (!parsed.ok) continue;
    const tags = ghlUpsertBody(parsed.lead, "loc").tags;
    assert.ok(tags.includes(tag));
    assert.equal(tags.includes(original.pageTag), false);
  }
});

test("ads-only variants are not linked from other pages or navigation", () => {
  const own = new Set([
    join(srcRoot, "config", "ads-treatment-pages.ts"),
    join(srcRoot, "config", "ads-treatment-paths.ts"),
  ]);
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const file = join(dir, name);
      if (statSync(file).isDirectory()) walk(file);
      else if (/\.(tsx?|css)$/.test(name) && !name.endsWith(".test.ts") && !own.has(file)) {
        const text = readFileSync(file, "utf8");
        assert.doesNotMatch(text, /["'`]\/(?:personalized-weight-loss|hormones|hormones-women|hormones-men)(?:["'`/?#])/, file);
      }
    }
  };
  walk(srcRoot);
});

test("shared header and footer recognize concierge and treatment pages without listing treatments", async () => {
  const nav = await import("../config/treatment-navigation");
  const { conciergePath } = await import("../config/concierge-page");
  assert.equal(nav.conciergeNavigationPath, conciergePath);
  const css = readFileSync(join(srcRoot, "app", "globals.css"), "utf8");
  const landing = readFileSync(join(srcRoot, "components", "treatment-landing.tsx"), "utf8");
  assert.match(landing, /<article data-treatment=/);
  assert.match(css, /body:has\(article\[data-treatment\]\) \.footer-treatment-tagline/);
  for (const file of ["components/footer-tagline.tsx", "components/header-quiz-link.tsx", "config/treatment-navigation.ts"]) {
    assert.doesNotMatch(readFileSync(join(srcRoot, file), "utf8"), /peptide/i, file);
  }
});

test("weight loss ads offer uses the updated frequent check-in wording", () => {
  const offer = adsTreatmentPages.weightLoss.offers.find((o) => o.title === "Ongoing help, support, and management");
  assert.equal(
    offer?.body,
    "Too many weight loss programs hand out GLP-1s with no ongoing help, support, or management. Here, Liz, your concierge practitioner, checks in with you frequently to make sure you reach your goals without risking your health, and our physician clears and oversees your plan from the start.",
  );
  const original = treatmentPages["medical-weight-loss"].offers.find((o) => o.title === "Ongoing help, support, and management");
  assert.match(original!.body, /^Everyone is prescribing Ozempic/);
  assert.match(original!.body, /Here, your plan is cleared and overseen by our physician/);
});

test("hormone ads variant uses gender-neutral copy and leaves the original unchanged", () => {
  const page = adsTreatmentPages.hormones;
  assert.equal(page.metaTitle, "Physician-Overseen Hormone Health");
  assert.equal(page.title, "Hormone health, looked at in full.");
  assert.equal(
    page.metaDescription,
    "Physician-overseen hormone health, with ongoing support from your concierge practitioner and a quarterly follow-up hormone panel. Start with a complimentary call with a staff member.",
  );
  assert.doesNotMatch(JSON.stringify(page), /women|woman|female|menopaus/i);
  assert.equal(treatmentPages["hormone-health"].metaTitle, "Physician-Overseen Hormone Health for Women");
  assert.equal(treatmentPages["hormone-health"].title, "Hormone health for women, looked at in full.");
  assert.match(treatmentPages["hormone-health"].metaDescription, /^Physician-overseen hormone health and hormone replacement therapy for women,/);
  assert.equal(page.contactAudience, "neutral");
  assert.equal("contactAudience" in treatmentPages["hormone-health"], false);
});
