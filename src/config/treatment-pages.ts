import type { Faq } from "@/lib/content";
import { followUpContactStart } from "@/config/follow-up";

/**
 * Google Search treatment landing pages (draft, 17 Dec 2026).
 *
 * Matthew approved naming the Google-allowed treatments on Google pages:
 * IV / NAD / vitamin IV therapy, comprehensive bloodwork, medical weight loss
 * (no drug names), and generic hormone health / hormone replacement therapy
 * (no named hormones). Every page names a treatment, so all copy here is
 * PENDING LIZ'S APPROVAL. Keep these pages out of Meta ads.
 *
 * Launch pass (18 Dec 2026): same editorial design as /concierge, hero sells
 * the introductory call with no price, one-on-one virtual care with Liz
 * Suarez, no "we" framing, and Boca Raton only where IV therapy is given in
 * person.
 *
 * Never mention: stem cells, exosomes, PRP, peptides, GLP-1 or other drug
 * names, methylene blue, CBD, chelation, Plaquex, EBOO, ozone, disease names.
 * No links to the main site, which lists restricted therapies.
 */

export type TreatmentSlug =
  | "iv-therapy"
  | "bloodwork"
  | "hormone-health"
  | "medical-weight-loss"
  | "lab-testing";

export type TreatmentPage = {
  slug: TreatmentSlug;
  path: `/${TreatmentSlug}`;
  /** Tag added to the lead in the CRM. Neutral, no health detail beyond the page. */
  pageTag: string;
  /** Meta ViewContent name. */
  contentName: string;
  /** Quiz this page sends visitors to. */
  quiz: "energy" | "weight-loss";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  notice?: string;
  title: string;
  sub: string;
  heroFacts: string[];
  offersEyebrow: string;
  offersTitle: string;
  offers: { title: string; body: string }[];
  approachTitle: string;
  approach: string[];
  whyTitle: string;
  why: { title: string; body: string }[];
  lizBody: string;
  faqs: Faq[];
  finalTitle: string;
  finalBody: string;
};

export const treatmentCta = "Request a complimentary call";

export const treatmentHeroNote = `Get a complimentary call with ${followUpContactStart()} to make sure this is the right treatment for you.`;

export const treatmentConsultCost =
  "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.";

export const treatmentStepsEyebrow = "Getting started";
export const treatmentStepsTitle = "How it begins.";

export const treatmentSteps = [
  {
    title: "Request a complimentary call",
    body: "Leave your name, phone, and email in the form on this page. No quiz needed. Liz Suarez calls you for a complimentary call to make sure this is the right treatment for you.",
  },
  {
    title: "Your full virtual consultation",
    body: `If you decide to move forward, you meet Liz one on one by video for your full consultation, from wherever you are. Plan on about an hour. ${treatmentConsultCost}`,
  },
  {
    title: "Decide on your plan together",
    body: "If you move ahead, Liz builds your plan around your history and labs, and walks you through your options.",
  },
] as const;

const consultFaqs: Faq[] = [
  {
    question: "Is the consult virtual?",
    answer:
      "Yes. Your first step is a complimentary call with Liz Suarez to make sure this is the right treatment for you. If you decide to move forward, your full consultation with Liz is one on one by video, from wherever you are.",
  },
  {
    question: "What does the consult cost?",
    answer: treatmentConsultCost,
  },
  {
    question: "How long is it?",
    answer: "Plan on about an hour.",
  },
  {
    question: "Do I need labs?",
    answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
  },
];

const whyCommon = [
  {
    title: "Your full history first",
    body: "Diet, sleep, stress, and what has already been tried, before anyone guesses.",
  },
  {
    title: "Comprehensive bloodwork",
    body: "A full panel, read against optimized ranges, so the plan isn't a guess.",
  },
  {
    title: "One person who knows your story",
    body: "You work one on one with Liz from your first conversation.",
  },
  {
    title: "Physician-overseen care",
    body: "Plans are built under physician oversight, and adjusted with you over time.",
  },
];

const whyTitle = "A quick appointment looks at a few numbers. Liz looks at the whole picture.";

const virtualFacts = ["Complimentary call with Liz", "Consult by video", "One on one with Liz"];

const lizIntro =
  "From your first conversation, you work one on one with Liz Suarez, by video, from wherever you are. She takes the time to look at your routine and history, and builds the plan with you.";

export const treatmentPages: Record<TreatmentSlug, TreatmentPage> = {
  "iv-therapy": {
    slug: "iv-therapy",
    path: "/iv-therapy",
    pageTag: "page-iv-therapy",
    contentName: "treatment-iv-therapy",
    quiz: "energy",
    metaTitle: "IV Therapy in Boca Raton",
    metaDescription:
      "IV vitamin therapy and NAD IV in Boca Raton, FL. Start with a complimentary call with Liz Suarez.",
    eyebrow: "IV Therapy · One on one with Liz Suarez",
    title: "IV therapy in Boca Raton, planned around you.",
    sub: "IV vitamin therapy and NAD IV, with formulas chosen after a health assessment. Your first step is a complimentary call with Liz Suarez.",
    heroFacts: ["Complimentary call with Liz", "One on one with Liz", "IV visits in Boca Raton"],
    offersEyebrow: "IV therapy",
    offersTitle: "IV options Liz can discuss with you",
    offers: [
      {
        title: "IV vitamin therapy",
        body: "Vitamins, minerals, antioxidants, and fluids delivered by IV drip. Options include hydration, energy, immune support, and the Myers' Cocktail.",
      },
      {
        title: "NAD IV therapy",
        body: "An NAD infusion, discussed during your consult to see whether it fits your goals.",
      },
      {
        title: "High-dose vitamin C IV",
        body: "A vitamin C infusion, considered as part of your plan when it makes sense for you.",
      },
    ],
    approachTitle: "Start with the why, not a drip.",
    approach: [
      "Many people look at IV therapy when energy, recovery, or hydration feel off.",
      "A quick IV visit can help for a day. Liz starts by asking what's behind how you feel, with your history and, when it makes sense, bloodwork. Then you decide together whether IV therapy belongs in your plan.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Where does IV therapy happen?",
        answer:
          "In person in Boca Raton, FL, if you and Liz decide it fits your plan. Your first step is a complimentary call with Liz Suarez.",
      },
      {
        question: "How is the IV formula chosen?",
        answer:
          "It starts with a health assessment. Liz reviews your history and goals, and formulas are customized from there.",
      },
    ],
    finalTitle: "Thinking about IV therapy? Get a complimentary call.",
    finalBody: "Leave your details below. Liz Suarez will call you for a complimentary call to get to know you and make sure this is the right treatment for you.",
  },

  bloodwork: {
    slug: "bloodwork",
    path: "/bloodwork",
    pageTag: "page-bloodwork",
    contentName: "treatment-bloodwork",
    quiz: "energy",
    metaTitle: "Comprehensive Bloodwork with Liz Suarez",
    metaDescription:
      "Comprehensive bloodwork and functional lab testing, read against optimized ranges. Start with a complimentary call with Liz Suarez.",
    eyebrow: "Comprehensive Bloodwork · One on one with Liz Suarez",
    title: "Comprehensive bloodwork, read against your goals.",
    sub: "A full panel, read against optimized ranges, so the plan isn't a guess. Start with a complimentary call with Liz Suarez.",
    heroFacts: virtualFacts,
    offersEyebrow: "Bloodwork",
    offersTitle: "What comprehensive bloodwork covers",
    offers: [
      {
        title: "A full panel",
        body: "Markers across hormones, thyroid, metabolic, and nutrient health, as appropriate for you.",
      },
      {
        title: "Read against optimized ranges",
        body: "Results are reviewed against optimized ranges, not only the standard reference range.",
      },
      {
        title: "Functional lab testing",
        body: "Additional functional testing when it helps answer a question about your health.",
      },
    ],
    approachTitle: "A normal result doesn't always mean optimal.",
    approach: [
      "Some people are told their labs were normal and still don't feel like themselves.",
      "Liz looks at your history, your routine, and your labs together, so the next step is based on the whole picture.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Is bloodwork included in the consult?",
        answer:
          "No. Labs are ordered only if they make sense for you, and they're billed based on what's needed.",
      },
    ],
    finalTitle: "Want your labs read in full context? Get a complimentary call.",
    finalBody: "Leave your details below. Liz Suarez will call you for a complimentary call to get to know you and make sure this is the right treatment for you.",
  },

  "hormone-health": {
    slug: "hormone-health",
    path: "/hormone-health",
    pageTag: "page-hormone-health",
    contentName: "treatment-hormone-health",
    quiz: "energy",
    metaTitle: "Hormone Health for Women with Liz Suarez",
    metaDescription:
      "Hormone health and hormone replacement therapy for women, starting with bloodwork and a complimentary call with Liz Suarez.",
    eyebrow: "Hormone Health · One on one with Liz Suarez",
    title: "Hormone health for women, looked at in full.",
    sub: "Hormone replacement therapy and hormone support, guided by your history and bloodwork. Start with a complimentary call with Liz Suarez.",
    heroFacts: virtualFacts,
    offersEyebrow: "Hormone health",
    offersTitle: "How Liz approaches hormone health",
    offers: [
      {
        title: "Hormone bloodwork",
        body: "Hormone and thyroid markers, read against optimized ranges, when labs make sense for you.",
      },
      {
        title: "Hormone replacement therapy",
        body: "Discussed on your consult. Whether it's right for you is decided with Liz and physician oversight, after your history and labs are reviewed.",
      },
      {
        title: "Lifestyle support",
        body: "Sleep, stress, nutrition, and routine, because they shape how you feel day to day.",
      },
    ],
    approachTitle: "Tired, foggy, or not feeling like yourself?",
    approach: [
      "Changes in sleep, energy, mood, or weight can have more than one cause, and hormones are one part of the picture.",
      "Liz starts with your full history and labs, then builds one plan around what's behind how you feel.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Will I be prescribed something on the consult?",
        answer:
          "Not automatically. The consult is a one-on-one conversation about your history and goals. Any care plan is decided with physician oversight.",
      },
    ],
    finalTitle: "Want your hormone health looked at in full? Get a complimentary call.",
    finalBody: "Leave your details below. Liz Suarez will call you for a complimentary call to get to know you and make sure this is the right treatment for you.",
  },

  "medical-weight-loss": {
    slug: "medical-weight-loss",
    path: "/medical-weight-loss",
    pageTag: "page-medical-weight-loss",
    contentName: "treatment-medical-weight-loss",
    quiz: "weight-loss",
    metaTitle: "Medical Weight Loss with Liz Suarez",
    metaDescription:
      "Medical weight loss with physician-overseen care from Liz Suarez. For adults 18 and older. Start with a complimentary call with Liz Suarez.",
    eyebrow: "Medical Weight Loss · One on one with Liz Suarez",
    notice: "For adults 18 and older.",
    title: "Medical weight loss, built around your week.",
    sub: "When the diets, the apps, and the classes stopped working, start with the why. Then a complimentary call with Liz Suarez to make sure this is the right treatment for you.",
    heroFacts: virtualFacts,
    offersEyebrow: "Medical weight loss",
    offersTitle: "What medical weight loss looks like with Liz",
    offers: [
      {
        title: "A medically supervised plan",
        body: "Liz looks at history, routine, sleep, stress, and labs if they make sense. The plan may combine nutrition, lifestyle, and care decided with physician oversight.",
      },
      {
        title: "Comprehensive bloodwork",
        body: "A full panel, read against optimized ranges, when labs make sense for you.",
      },
      {
        title: "Ongoing support",
        body: "One personalized, monitored plan, adjusted with you over time.",
      },
    ],
    approachTitle: "It's not you.",
    approach: [
      "You've done the diets, the apps, and the classes. It worked for a while, then the effort stopped showing.",
      "What your doctor calls normal isn't optimal. Liz looks at the whole picture, including why the last plan stopped working.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Is there an age requirement?",
        answer: "Yes. Adults 18 and older. Under 18, the check stops before any contact details.",
      },
    ],
    finalTitle: "If nothing has changed, start with a complimentary call.",
    finalBody:
      "Leave your details below. Liz Suarez will call you for a complimentary call to get to know you and make sure this is the right treatment for you. Adults 18 and older.",
  },

  "lab-testing": {
    slug: "lab-testing",
    path: "/lab-testing",
    pageTag: "page-lab-testing",
    contentName: "treatment-lab-testing",
    quiz: "energy",
    metaTitle: "Functional Lab Testing with Liz Suarez",
    metaDescription:
      "Functional lab testing, including heavy metal, mold exposure, and genetic health testing, read in full context. Start with a complimentary call with Liz Suarez.",
    eyebrow: "Functional Lab Testing · One on one with Liz Suarez",
    title: "Functional lab testing, read in full context.",
    sub: "Heavy metal, mold exposure, and genetic health testing, reviewed alongside your history and bloodwork. Start with a complimentary call with Liz Suarez.",
    heroFacts: virtualFacts,
    offersEyebrow: "Lab testing",
    offersTitle: "Testing Liz can discuss on your consult",
    offers: [
      {
        title: "Heavy metal testing",
        body: "Looks at heavy metals that may build up in the body over time.",
      },
      {
        title: "Mold exposure testing",
        body: "Looks at markers linked to mold exposure in your environment.",
      },
      {
        title: "Genetic health testing",
        body: "Looks at genes involved in detoxification, nutrient metabolism, and hormone regulation.",
      },
    ],
    approachTitle: "Testing is only useful when someone reads it with you.",
    approach: [
      "Liz recommends testing based on your health history and goals, then reads the results alongside your routine and bloodwork.",
      "The goal is one clear next step, not a stack of reports.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Which tests would I need?",
        answer: "Only the ones that make sense for you. Liz recommends testing after reviewing your history.",
      },
    ],
    finalTitle: "Wondering which tests make sense? Get a complimentary call.",
    finalBody: "Leave your details below. Liz Suarez will call you for a complimentary call to get to know you and make sure this is the right treatment for you.",
  },
};

export const treatmentSlugs = Object.keys(treatmentPages) as TreatmentSlug[];

/** CRM page tag for a lead whose first landing page was a treatment page. */
export function treatmentPageTag(landingPath: string): string | null {
  const clean = landingPath.split("?")[0]?.replace(/\/+$/, "") ?? "";
  for (const page of Object.values(treatmentPages)) {
    if (page.path === clean) return page.pageTag;
  }
  return null;
}

/** The CTAs on these pages scroll to the contact form instead of opening a quiz. */
export const treatmentRequestHref = "#request-call";
