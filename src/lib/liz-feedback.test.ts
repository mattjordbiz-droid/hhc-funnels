import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { concierge, conciergeCta } from "../config/concierge-page";
import {
  fitCallNote,
  ivOptionsMenu,
  testingOptionsMenu,
  treatmentCta,
  treatmentHeroNote,
  treatmentPages,
  treatmentPageTag,
  treatmentSlugs,
  treatmentSteps,
} from "../config/treatment-pages";
import { leadTags, parseSafeLead } from "./lead-pipe";
import sitemap from "../app/sitemap";
import { absoluteUrl, indexablePaths } from "./indexing";

/** Liz's feedback via Matthew, 25 Dec 2026, across /concierge and the six treatment pages. */

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

const sevenPages = ["/concierge", ...treatmentSlugs.map((s) => `/${s}`)];

const treatmentCopy = [
  ...strings(treatmentPages),
  ...strings(ivOptionsMenu),
  ...strings(testingOptionsMenu),
  ...treatmentSteps.flatMap((s) => [s.title, s.body]),
  treatmentCta,
  treatmentHeroNote,
  fitCallNote,
].join("\n");
const conciergeCopy = [...strings(concierge), conciergeCta].join("\n");
const form = read("../components/contact-request-form.tsx");

test("eight Google pages: /concierge plus seven treatment pages including /peptide-therapy and /lyme-disease", () => {
  assert.equal(sevenPages.length, 8);
  assert.ok(treatmentSlugs.includes("peptide-therapy"));
  for (const slug of treatmentSlugs) {
    assert.ok(existsSync(new URL(`../app/(site)/${slug}/page.tsx`, import.meta.url)), slug);
  }
  const peptide = read("../app/(site)/peptide-therapy/page.tsx");
  assert.match(peptide, /treatmentPages\["peptide-therapy"\]/);
  assert.match(peptide, /robots: \{ index: false, follow: false \}/);
  assert.equal(treatmentPages["peptide-therapy"].path, "/peptide-therapy");
});

test("a contact form lead from /peptide-therapy gets the page-peptide-therapy tag", () => {
  assert.equal(treatmentPageTag("/peptide-therapy"), "page-peptide-therapy");
  const parsed = parseSafeLead({
    firstName: "HHC Test",
    lastName: "",
    email: "hhc-test@example.com",
    phone: "(561) 555-0100",
    angle: "energy",
    audience: "neutral",
    quizComplete: false,
    attribution: { utm_source: "google", landing_path: "/peptide-therapy" },
    pagePath: "/peptide-therapy",
  });
  assert.equal(parsed.ok, true);
  if (parsed.ok) assert.ok(leadTags(parsed.lead).includes("page-peptide-therapy"));
});

test("zero $150 across all 8 pages, including the shared form and modals", () => {
  for (const text of [treatmentCopy, conciergeCopy, form]) assert.doesNotMatch(text, /\$\s?150|\b150\b/);
  for (const slug of treatmentSlugs) {
    assert.doesNotMatch(read(`../app/(site)/${slug}/page.tsx`), /\$150/);
  }
});

test("zero NAD on /concierge and /iv-therapy, including the IV options popup", () => {
  assert.doesNotMatch(conciergeCopy, /nad/i);
  const iv = [...strings(treatmentPages["iv-therapy"]), ...strings(ivOptionsMenu)].join("\n");
  assert.doesNotMatch(iv, /nad/i);
  assert.doesNotMatch(treatmentCopy, /\bnad\b/i);
});

test("complimentary call copy is a non-medical fit call with a staff member and never names Liz", () => {
  // Hero note
  for (const note of [treatmentHeroNote, concierge.heroNote]) {
    assert.match(note, /staff member/);
    assert.match(note, /not a medical consultation|No medical questions/);
    assert.match(note, /right (fit )?for you/);
    assert.doesNotMatch(note, /Liz/);
  }
  // Steps
  for (const steps of [treatmentSteps, concierge.steps]) {
    const call = steps[1];
    assert.match(call.title, /staff member/);
    assert.match(call.body, /not a medical consultation/);
    assert.doesNotMatch(`${call.title} ${call.body}`, /Liz/);
  }
  // Form section copy on each page
  for (const slug of treatmentSlugs) {
    const page = treatmentPages[slug];
    assert.match(page.finalBody, /staff member/, slug);
    assert.match(page.finalBody, /not a medical consultation/, slug);
    assert.match(page.finalBody, /right fit for you/, slug);
    assert.doesNotMatch(`${page.finalTitle} ${page.finalBody}`, /Liz/, slug);
    for (const faq of page.faqs.filter((f) => /complimentary call/i.test(`${f.question} ${f.answer}`))) {
      assert.doesNotMatch(faq.answer, /Liz/, `${slug}: ${faq.question}`);
    }
    assert.doesNotMatch(page.sub, /Liz/, slug);
  }
  assert.match(concierge.finalBody, /staff member/);
  assert.match(concierge.finalBody, /not a medical consultation/);
  assert.doesNotMatch(`${concierge.finalTitle} ${concierge.finalBody}`, /Liz/);
  for (const faq of concierge.faqs.filter((f) => /complimentary call/i.test(`${f.question} ${f.answer}`))) {
    assert.doesNotMatch(faq.answer, /Liz/, faq.question);
  }
  // Form and confirmation state (shared by all 8 pages)
  assert.match(form, /data-testid="contact-request-form"/);
  const from = form.indexOf("contact-request-confirmation");
  const confirmation = form.slice(from, form.indexOf("</div>", from));
  assert.match(confirmation, /A staff member will contact you for your complimentary call/);
  assert.match(confirmation, /not a medical consultation/);
  assert.match(confirmation, /right fit for you/);
  assert.doesNotMatch(form, /Liz/);
  // No quiz on any of the 7 pages
  for (const file of ["../components/concierge-landing.tsx", "../components/treatment-landing.tsx"]) {
    assert.match(read(file), /<ContactRequestForm/, file);
    assert.doesNotMatch(read(file), /\/quiz/, file);
  }
});

test("/concierge: OPTIONAL membership, EBOO, peptide therapy in hormones, virtual or in-person, physicians", () => {
  assert.equal(concierge.membershipEyebrow, "OPTIONAL");
  const landing = read("../components/concierge-landing.tsx");
  assert.match(landing, /concierge-membership-optional/);
  const iv = concierge.includes.find((i) => /IV/.test(i.title));
  assert.ok(iv);
  assert.match(`${iv!.title} ${iv!.body}`, /EBOO/);
  assert.doesNotMatch(`${iv!.title} ${iv!.body}`, /NAD/i);
  const hormones = concierge.includes.find((i) => /hormone/i.test(i.title));
  assert.ok(hormones);
  assert.match(hormones!.title, /peptide therapy/i);
  assert.equal((hormones as { href?: string }).href, "/peptide-therapy");
  assert.match(conciergeCopy, /virtual or in-person care/i);
  assert.match(conciergeCopy, /physician-overseen care/i);
  assert.doesNotMatch(conciergeCopy, /brick[- ]and[- ]mortar/i);
  const direct = concierge.pillars.find((p) => /Direct access/.test(p.title));
  assert.match(direct!.body, /virtual or in-person care/i);
  assert.doesNotMatch(conciergeCopy, /virtual care|virtual-only|wherever you are/i);
});

test("/iv-therapy and /bloodwork have a Show all options popup with real options from Liz's site", () => {
  const iv = treatmentPages["iv-therapy"];
  assert.equal(iv.optionsMenu?.buttonLabel, "Show all IV options");
  assert.equal(ivOptionsMenu.options.length, 10);
  assert.deepEqual(
    ivOptionsMenu.options.map((o) => o.title),
    [
      "IV Vitamin Therapy",
      "High-Dose Vitamin C IV Therapy",
      "EBOO IV Therapy (Extracorporeal Blood Oxygenation and Ozonation)",
      "IV Ozone Therapy",
      "Plaquex IV Therapy",
      "IV Chelation Therapy",
      "Methylene Blue IV Therapy",
      "CBD IV Therapy",
      "Procaine IV Therapy",
      "Exosomes IV Therapy",
    ],
  );
  assert.ok(iv.offers.some((o) => /EBOO/.test(o.title)));
  // Featured cards: vitamin C is covered by IV vitamin therapy, so the third card is Methylene blue.
  assert.deepEqual(iv.offers.map((o) => o.title), ["IV vitamin therapy", "EBOO IV therapy", "Methylene blue IV therapy"]);
  assert.ok(!iv.offers.some((o) => /vitamin C/i.test(o.title + " " + o.body)));

  const bw = treatmentPages.bloodwork;
  assert.equal(bw.optionsMenu?.buttonLabel, "Show all testing options");
  assert.equal(testingOptionsMenu.options.length, 7);
  const names = testingOptionsMenu.options.map((o) => o.title).join("\n");
  for (const n of ["Heavy metal", "Mold", "Lyme disease", "Genetic", "Advanced lab testing"]) assert.match(names, new RegExp(n));

  const landing = read("../components/treatment-landing.tsx");
  assert.match(landing, /<OptionsModal \{\.\.\.page\.optionsMenu\} \/>/);
  const modal = read("../components/options-modal.tsx");
  assert.match(modal, /role="dialog"/);
  assert.match(modal, /aria-modal="true"/);
  assert.match(modal, /aria-labelledby/);
  assert.match(modal, /event\.key === "Escape"/);
  assert.match(modal, /event\.target === event\.currentTarget/);
  assert.match(modal, /aria-label="Close"/);
  assert.match(modal, /overflow-y-auto/);
  assert.match(modal, /font-serif/);
});

test("/bloodwork: normal ranges are not optimized, more markers, environmental testing", () => {
  const text = strings(treatmentPages.bloodwork).join("\n");
  assert.match(text, /"Normal" ranges are not optimized/);
  assert.match(text, /More markers than most physicians ever run/);
  assert.match(text, /Environmental testing for heavy metals, diseases, and parasites/);
});

test("/medical-weight-loss: first-month check-in and ongoing supervision", () => {
  const text = strings(treatmentPages["medical-weight-loss"]).join("\n");
  assert.match(text, /Everyone is prescribing Ozempic/);
  assert.match(text, /no ongoing help, support, or management/);
  assert.match(text, /losing weight too fast or not at all/);
  assert.match(text, /negative impact on the body/);
  assert.match(text, /first month/);
  assert.match(text, /plan is tailored to you and won't harm you/);
  assert.match(text, /cleared and overseen by our physician, and supervised appropriately by Liz, your concierge practitioner,/);
});

test("/hormone-health links to /peptide-therapy and mentions the quarterly follow-up hormone panel", () => {
  const page = treatmentPages["hormone-health"];
  assert.equal(page.related?.href, "/peptide-therapy");
  const text = strings(page).join("\n");
  assert.match(text, /quarterly follow-up hormone panel/);
  assert.match(text, /dosed appropriately/);
  assert.match(text, /no ongoing help, support, or management/);
  assert.match(read("../components/treatment-landing.tsx"), /href=\{page\.related\.href\}/);
});

test("/peptide-therapy uses the same ongoing supervision framing", () => {
  const text = strings(treatmentPages["peptide-therapy"]).join("\n");
  assert.match(text, /no ongoing help, support, or (management|monitoring)/);
  assert.match(text, /supervised appropriately/);
  assert.match(text, /BPC-157/);
  assert.match(text, /follow-up/);
});

test("/lab-testing mentions Lyme disease and environmental testing", () => {
  const text = strings(treatmentPages["lab-testing"]).join("\n");
  assert.match(text, /Lyme disease/);
  assert.match(text, /[Ee]nvironmental testing/);
  assert.ok(treatmentPages["lab-testing"].offers.some((o) => /Lyme disease/.test(o.title)));
  assert.ok(treatmentPages["lab-testing"].offers.some((o) => /Environmental/.test(o.title)));
});

test("all 8 pages: virtual or in-person framing, US spelling, no em dashes, never RN", () => {
  for (const slug of treatmentSlugs) {
    const text = strings(treatmentPages[slug]).join("\n");
    assert.match(text, /virtual or in-person care/i, slug);
    assert.match(text, /physicians?/i, slug);
    assert.doesNotMatch(text, /virtual care|wherever you are|by video/i, slug);
    assert.doesNotMatch(text, /brick[- ]and[- ]mortar/i, slug);
  }
  const all = `${treatmentCopy}\n${conciergeCopy}\n${form}`;
  assert.doesNotMatch(all, /—|–/);
  assert.doesNotMatch(all, /\bRN\b/);
  assert.doesNotMatch(all, /optimis|personalis|organis|colour/i);
  const footer = read("../components/footer-tagline.tsx");
  assert.match(footer, /Virtual or in-person care · Physician-overseen care/);
});

test("/lyme-disease uses the shared treatment template and lead tag", () => {
  const page = treatmentPages["lyme-disease"];
  assert.equal(page.path, "/lyme-disease");
  assert.equal(page.pageTag, "page-lyme-disease");
  assert.equal(page.contentName, "treatment-lyme-disease");
  assert.equal(treatmentPageTag("/lyme-disease"), "page-lyme-disease");
  assert.equal(treatmentPageTag("/lyme-disease/"), "page-lyme-disease");
  const route = read("../app/(site)/lyme-disease/page.tsx");
  assert.match(route, /treatmentPages\["lyme-disease"\]/);
  assert.match(route, /<TreatmentLanding page=[{]page[}]/);
  assert.match(route, /robots: [{] index: false, follow: false [}]/);
  // Like the other Google treatment pages, it is noindex and not in the sitemap.
  assert.deepEqual(
    sitemap().map((entry) => entry.url),
    indexablePaths.map((path) => absoluteUrl(path)),
  );
  assert.ok(!sitemap().some((entry) => entry.url.includes("/lyme-disease") || entry.url.includes("/peptide-therapy")));
});

test("/lyme-disease describes testing and physician-overseen care without diagnosing or promising results", () => {
  const page = treatmentPages["lyme-disease"];
  const text = strings(page).join("\n");
  assert.match(page.eyebrow, /Virtual or in-person care/);
  assert.equal(page.heroFacts, treatmentPages["peptide-therapy"].heroFacts);
  assert.equal(page.why, treatmentPages["peptide-therapy"].why);
  assert.equal(page.lizBody, treatmentPages["peptide-therapy"].lizBody);
  for (const faq of treatmentPages["peptide-therapy"].faqs.slice(0, 3)) {
    assert.ok(page.faqs.includes(faq), faq.question);
  }
  for (const pattern of [/fatigue/i, /joint pain/i, /brain fog/i, /labs are normal/i, /co-infection/i, /Babesia/, /Bartonella/, /Ehrlichia/, /Anaplasma/, /Environmental and infectious burden testing/, /Physician-overseen care/i]) {
    assert.match(text, pattern);
  }
  assert.doesNotMatch(text, /[$]/);
  assert.doesNotMatch(text, /cure|guarantee|testimonial/i);
  assert.doesNotMatch(text, /you (have|may have|could have) (chronic )?lyme/i);
  assert.ok(page.finalBody.includes(fitCallNote));
});

test("/lyme-disease links to and from /lab-testing, and /concierge lists Lyme disease testing", () => {
  assert.equal(treatmentPages["lyme-disease"].related?.href, "/lab-testing");
  assert.equal(treatmentPages["lab-testing"].related?.href, "/lyme-disease");
  const item = concierge.includes.find((i) => i.href === "/lyme-disease");
  assert.ok(item);
  assert.equal(item.title, "Lyme disease, heavy metal, mold, and genetic testing");
  assert.match(item.body, /Lyme disease/);
  assert.match(item.body, /environmental exposures and inherited factors/);
  assert.equal(item.linkLabel, "Learn about Lyme disease testing");
});

/** Liz's feedback via Matthew, 29 Dec 2026. */
test("all 8 new funnel pages: one physician oversees care, with no plural physician wording", () => {
  const footer = read("../components/footer-tagline.tsx");
  const footerLine = footer.match(/Virtual or in-person care · ([^\n]*?) · Based in/);
  assert.ok(footerLine);
  const pages: [string, string][] = [
    ["/concierge", conciergeCopy],
    ...treatmentSlugs.map((slug): [string, string] => [slug, strings(treatmentPages[slug]).join("\n")]),
  ];
  const shared = [...treatmentSteps.flatMap((s) => [s.title, s.body]), treatmentHeroNote, fitCallNote, footerLine[0]].join("\n");
  for (const [name, text] of pages) {
    const all = name === "/concierge" ? text + "\n" + footerLine[0] : text + "\n" + shared;
    assert.doesNotMatch(all, /your physicians|with physicians|direct treatment with|physician[- ]led|led by physicians/i, name);
    assert.match(all, /physician[- ]overseen/i, name);
    assert.match(all, /Your physician and Liz, your concierge practitioner, review your labs and history\. Your physician clears you for each treatment and oversees you throughout your entire plan/, name);
    assert.doesNotMatch(all, /CJC[- ]?1295|ipamorelin|AOD[- ]?9604|selank|thymosin alpha[- ]?1|kisspeptin|MK[- ]?677|ibutamoren|melanotan|GHK[- ]?Cu/i, name);
  }
  assert.match(read("../components/treatment-landing.tsx"), /page\.trustNote/);
  const hero = "Book a complimentary discovery call. A staff member will talk through your goals, explain what we have to offer, and together we will decide if our concierge practice is the right fit for you. This is not a medical consultation.";
  assert.equal(treatmentHeroNote, hero);
  assert.equal(concierge.heroNote, hero);
});

test("bloodwork, weight loss and peptide pages reflect Liz's 29 Dec feedback", () => {
  for (const slug of ["bloodwork", "lab-testing"] as const) {
    assert.match(treatmentPages[slug].whyTitle, /Liz, your concierge practitioner, reviews the whole picture/);
    assert.match(treatmentPages[slug].why[1].body, /Liz (reviews|does)/);
  }
  const weight = treatmentPages["medical-weight-loss"];
  assert.equal(weight.title, "Medical weight loss, tailored to you.");
  assert.match(weight.sub, /weren't tailored to you/);
  assert.match(weight.sub, /complimentary call with a staff member/);
  const weightText = strings(weight).join("\n");
  assert.match(weightText, /Ozempic/);
  assert.match(weightText, /compounded semaglutide/);
  assert.match(weightText, /compounded tirzepatide/);
  for (const slug of ["medical-weight-loss", "peptide-therapy"] as const) {
    assert.match(treatmentPages[slug].trustNote ?? "", /licensed pharmacy/);
    assert.match(treatmentPages[slug].trustNote ?? "", /Never 'research use only'/);
  }
  assert.doesNotMatch(treatmentCopy + "\n" + conciergeCopy, /FDA[- ]approved/i);
});

test("all 8 Google funnels describe one concierge practitioner and use Liz's 30 Dec wording", () => {
  const all = [treatmentCopy, conciergeCopy].join(" ");
  assert.doesNotMatch(all, /\bteams?\b/i);
  assert.ok(conciergeCopy.includes("concierge practitioner"));
  for (const slug of treatmentSlugs) {
    assert.ok(strings(treatmentPages[slug]).join(" ").includes("concierge practitioner"), slug);
  }
  assert.ok(strings(treatmentPages["lyme-disease"]).some((s) => s.includes("Your concierge practitioner helps determine which tests are appropriate and puts together a personalized treatment plan based on lab results and symptoms under the direct oversight of our physician.")));
});

test("Liz is identified as the one-on-one concierge practitioner on all 8 Google funnels", () => {
  for (const body of [concierge.lizBody, ...treatmentSlugs.map((slug) => treatmentPages[slug].lizBody)]) {
    assert.match(body, /Liz Suarez, your concierge practitioner, takes care of you one on one throughout your plan/);
    assert.match(body, /under the direct oversight of our physician/);
  }
  for (const slug of treatmentSlugs) {
    assert.match(treatmentPages[slug].whyTitle, /Liz, your concierge practitioner,/, slug);
  }
  const all = [treatmentCopy, conciergeCopy].join(" ");
  assert.doesNotMatch(all, /Liz(?: Suarez)? and (?:your |our )?concierge practitioner|(?:your |our )?concierge practitioner and Liz|Dr\.? Liz/i);
});
