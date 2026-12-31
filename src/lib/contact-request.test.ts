import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { energyQuiz } from "../config/energy";
import { weightLossQuiz } from "../config/weight-loss";
import { ghlUpsertBody, leadTags, parseSafeLead } from "./lead-pipe";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");

const pages: [string, string, string, string][] = [
  ["/concierge", "page-concierge", "energy", "neutral"],
  ["/iv-therapy", "page-iv-therapy", "energy", "neutral"],
  ["/bloodwork", "page-bloodwork", "energy", "neutral"],
  ["/medical-weight-loss", "page-medical-weight-loss", "weight-loss", "neutral"],
  ["/hormone-health", "page-hormone-health", "energy", "women"],
  ["/lab-testing", "page-lab-testing", "energy", "neutral"],
  ["/peptide-therapy", "page-peptide-therapy", "energy", "neutral"],
  ["/lyme-disease", "page-lyme-disease", "energy", "neutral"],
];

test("a contact form lead from each direct page gets its page tag", () => {
  for (const [path, tag, angle, audience] of pages) {
    const parsed = parseSafeLead({
      firstName: "HHC Test",
      lastName: "",
      email: "hhc-test@example.com",
      phone: "(561) 555-0100",
      angle,
      audience,
      quizComplete: false,
      attribution: { utm_source: "google", gclid: "g1", landing_path: path },
      pagePath: path,
    });
    assert.equal(parsed.ok, true, path);
    if (!parsed.ok) continue;
    const tags = leadTags(parsed.lead);
    assert.ok(tags.includes(tag), `${path}: ${tags.join(",")}`);
    assert.ok(tags.includes("src-google"), path);
    assert.ok(!tags.includes("quiz-complete"), path);
    assert.ok(ghlUpsertBody(parsed.lead, "loc").tags.includes(tag), path);
  }
});

test("the contact form posts the lead API fields, sets landing_path to its page, and fires the Lead tracking", () => {
  const form = read("../components/contact-request-form.tsx");
  assert.match(form, /fetch\("\/api\/lead"/);
  for (const field of ["firstName", "email", "phone", "smsConsent", "eventId", "attribution", "pagePath"]) {
    assert.match(form, new RegExp(`\\b${field}\\b`), field);
  }
  assert.match(form, /landing_path: pagePath/);
  assert.match(form, /void trackLead\(/);
  assert.doesNotMatch(form, /answers/);
  for (const label of ["First name", "Phone", "Email"]) assert.ok(form.includes(`>${label}</Label>`), label);
});

test("the confirmation is a staff member fit call, with no Liz, team, we, or response time", () => {
  const form = read("../components/contact-request-form.tsx");
  assert.match(form, /contact-request-confirmation/);
  assert.match(form, /A staff member will contact you for your complimentary call/);
  assert.doesNotMatch(form, /Liz|followUpContact/);
  const from = form.indexOf("contact-request-confirmation");
  const confirmation = form.slice(from, form.indexOf("</div>", from));
  assert.doesNotMatch(confirmation, /\b(team|we|our|us)\b/i);
  assert.doesNotMatch(confirmation, /\b(soon|shortly|within|hours?|minutes?)\b|24\/7/i);
});

test("/concierge and the treatment pages carry the contact form and no quiz links", () => {
  for (const file of ["../components/concierge-landing.tsx", "../components/treatment-landing.tsx"]) {
    const src = read(file);
    assert.match(src, /<ContactRequestForm/, file);
    assert.match(src, /id="request-call"/, file);
    assert.doesNotMatch(src, /\/quiz/, file);
  }
  const header = read("../components/header-quiz-link.tsx");
  assert.match(header, /href="#request-call"/);
});

const bannedEverywhere =
  /our team|\bteam\b|in[- ]clinic|three-hour|treatment is in person in boca|travel to boca|can you travel/i;

test("the Boca travel question is gone from the Energy and Weight Loss quizzes", () => {
  for (const quiz of [energyQuiz, weightLossQuiz]) {
    assert.ok(!quiz.questions.some((q) => q.id === "quiz_can_travel"), quiz.id);
    assert.ok(!quiz.questions.some((q) => /boca|travel/i.test(q.prompt)), quiz.id);
  }
  assert.equal(energyQuiz.questions.length, 4);
  assert.equal(weightLossQuiz.questions.length, 5);
  const result = read("../components/result-view.tsx");
  assert.doesNotMatch(result, /travel|unfit|right fit/i);
});

test("funnel, quiz, result, booking, root, and footer copy follows the personalized virtual-first rule", () => {
  const files = [
    "../config/energy.ts",
    "../config/weight-loss.ts",
    "../config/campaigns.ts",
    "../config/site.ts",
    "../config/follow-up.ts",
    "../components/result-view.tsx",
    "../components/landing-page.tsx",
    "../components/quiz-flow.tsx",
    "../components/why-this-works.tsx",
    "../components/site-footer.tsx",
    "../components/consult-book.tsx",
    "../components/consult-confirmed.tsx",
    "../components/energy-direct-quiz.tsx",
    "../components/energy-direct-result.tsx",
    "../components/video-arm.tsx",
    "../components/ideal-funnel.tsx",
    "../components/ideal-weight-women.tsx",
    "../components/contact-request-form.tsx",
    "../components/footer-tagline.tsx",
    "../lib/direct-quiz.ts",
    "../lib/direct-quizzes.ts",
    "../lib/consult-payment.ts",
    "../app/(site)/page.tsx",
    "../app/layout.tsx",
  ];
  for (const file of files) {
    const src = read(file)
      .split("\n")
      .filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line))
      .join("\n");
    assert.doesNotMatch(src, bannedEverywhere, file);
    assert.doesNotMatch(src, /—/, file);
  }
  assert.match(read("../components/footer-tagline.tsx"), /Virtual care with Liz Suarez · Based in \$\{site\.city\}/);
});
