import assert from "node:assert/strict";
import test from "node:test";
import { brainFogVariants, clothesVariants, dismissedVariants } from "../config/campaigns";
import { energyVariants } from "../config/energy";
import { weightLossVariants } from "../config/weight-loss";
import { absoluteUrl, indexablePaths, isIndexablePath, siteOrigin, SITE_URL_FALLBACK } from "./indexing";

test("indexable paths are exactly the public funnel landings", () => {
  const expected = [
    ...Object.values(energyVariants),
    ...Object.values(weightLossVariants),
    ...Object.values(dismissedVariants),
    ...Object.values(brainFogVariants),
    ...Object.values(clothesVariants),
  ]
    .map((variant) => variant.path)
    .sort();

  assert.deepEqual([...indexablePaths].sort(), expected);
  assert.equal(isIndexablePath("/energy/women"), true);
  assert.equal(isIndexablePath("/energy/women/"), true);
  assert.equal(isIndexablePath("/"), false);
  assert.equal(isIndexablePath("/energy/quiz"), false);
  assert.equal(isIndexablePath("/preview/ideal/energy/women"), false);
  assert.equal(isIndexablePath("/quiz/energy/women"), false);
  assert.equal(isIndexablePath("/book"), false);
});

test("absolute urls use NEXT_PUBLIC_SITE_URL and the production fallback", () => {
  assert.equal(siteOrigin(undefined), SITE_URL_FALLBACK);
  assert.equal(siteOrigin("  "), SITE_URL_FALLBACK);
  assert.equal(siteOrigin("https://preview.example/"), "https://preview.example");
  assert.equal(
    absoluteUrl("/energy/women", SITE_URL_FALLBACK),
    "https://start.yourholistichealthconcierge.com/energy/women",
  );
  assert.equal(absoluteUrl("/", "https://example.test/"), "https://example.test");
  assert.equal(
    absoluteUrl("/weight-loss/men", "https://example.test/"),
    "https://example.test/weight-loss/men",
  );
});
