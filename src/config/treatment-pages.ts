import type { Faq } from "@/lib/content";
import { followUpLandingStepLine } from "@/config/follow-up";

/**
 * Google Search treatment landing pages (draft, 17 Dec 2026).
 *
 * Matthew approved naming the Google-allowed treatments on Google pages:
 * IV / NAD / vitamin IV therapy, comprehensive bloodwork, medical weight loss
 * (no drug names), and generic hormone health / hormone replacement therapy
 * (no named hormones). Every page names a treatment, so all copy here is
 * PENDING LIZ'S APPROVAL. Keep these pages out of Meta ads.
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
  offersTitle: string;
  offers: { title: string; body: string }[];
  approachTitle: string;
  approach: string[];
  whyTitle: string;
  why: { title: string; body: string }[];
  ctaNote: string;
  faqs: Faq[];
  finalTitle: string;
  finalBody: string;
};

export const treatmentCta = "See how we can help";

export const treatmentSteps = [
  {
    title: "Take the 2-minute check",
    body: "A few plain questions about your routine, your history, and what you want to change.",
  },
  {
    title: "Talk with Liz by video",
    body: followUpLandingStepLine(),
  },
  {
    title: "Get your physician-overseen plan",
    body: "If you move ahead, your plan is built around your history and labs, with in-clinic visits in Boca Raton.",
  },
] as const;

const consultFaqs: Faq[] = [
  {
    question: "Is the consult virtual?",
    answer:
      "Yes. You meet Liz one on one by video. In-clinic visits are in Boca Raton, FL, best within about a three-hour drive.",
  },
  {
    question: "What does the consult cost?",
    answer:
      "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.",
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

export const treatmentPages: Record<TreatmentSlug, TreatmentPage> = {
  "iv-therapy": {
    slug: "iv-therapy",
    path: "/iv-therapy",
    pageTag: "page-iv-therapy",
    contentName: "treatment-iv-therapy",
    quiz: "energy",
    metaTitle: "IV Therapy in Boca Raton",
    metaDescription:
      "IV vitamin therapy and NAD IV in Boca Raton, FL. Start with a virtual consult with Liz Suarez.",
    eyebrow: "IV Therapy · Physician-overseen care",
    title: "IV therapy in Boca Raton, planned around you.",
    sub: "IV vitamin therapy and NAD IV, with formulas chosen after a health assessment. Start with an introductory call so Liz Suarez can get to know you and see how we can help.",
    offersTitle: "IV options at our Boca Raton clinic",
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
      "A quick IV visit can help for a day. We start by asking what's behind how you feel, with your history and, when it makes sense, bloodwork. Then we decide together whether IV therapy belongs in your plan.",
    ],
    whyTitle: "A quick appointment looks at a few numbers. We look at the whole picture.",
    why: whyCommon,
    ctaNote: "Introductory call with Liz Suarez. A 2-minute check first.",
    faqs: [
      ...consultFaqs,
      {
        question: "Where does IV therapy happen?",
        answer: "In person at our clinic in Boca Raton, FL, if you and Liz decide it fits your plan.",
      },
      {
        question: "How is the IV formula chosen?",
        answer:
          "It starts with a health assessment. Liz reviews your history and goals, and formulas are customized from there.",
      },
    ],
    finalTitle: "Thinking about IV therapy? Start with a conversation.",
    finalBody: "See if a consult makes sense. About two minutes.",
  },

  bloodwork: {
    slug: "bloodwork",
    path: "/bloodwork",
    pageTag: "page-bloodwork",
    contentName: "treatment-bloodwork",
    quiz: "energy",
    metaTitle: "Comprehensive Bloodwork in Boca Raton",
    metaDescription:
      "Comprehensive bloodwork and functional lab testing in Boca Raton, FL, read against optimized ranges. Start with a virtual consult with Liz Suarez.",
    eyebrow: "Comprehensive Bloodwork · Physician-overseen care",
    title: "Comprehensive bloodwork, read against your goals.",
    sub: "A full panel, read against optimized ranges, so the plan isn't a guess. Start with an introductory call so Liz Suarez can get to know you and see how we can help.",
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
    whyTitle: "A quick appointment looks at a few numbers. We look at the whole picture.",
    why: whyCommon,
    ctaNote: "Introductory call with Liz Suarez. A 2-minute check first.",
    faqs: [
      ...consultFaqs,
      {
        question: "Is bloodwork included in the consult?",
        answer:
          "No. Labs are ordered only if they make sense for you, and they're billed based on what's needed.",
      },
    ],
    finalTitle: "Want your labs read in full context? Start with a conversation.",
    finalBody: "See if a consult makes sense. About two minutes.",
  },

  "hormone-health": {
    slug: "hormone-health",
    path: "/hormone-health",
    pageTag: "page-hormone-health",
    contentName: "treatment-hormone-health",
    quiz: "energy",
    metaTitle: "Hormone Health for Women in Boca Raton",
    metaDescription:
      "Hormone health and hormone replacement therapy for women in Boca Raton, FL, starting with bloodwork and a virtual consult with Liz Suarez.",
    eyebrow: "Hormone Health · Physician-overseen care",
    title: "Hormone health for women, looked at in full.",
    sub: "Hormone replacement therapy and hormone support, guided by your history and bloodwork. Start with an introductory call so Liz Suarez can get to know you and see how we can help.",
    offersTitle: "How we approach hormone health",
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
    whyTitle: "A quick appointment looks at a few numbers. We look at the whole picture.",
    why: whyCommon,
    ctaNote: "Introductory call with Liz Suarez. A 2-minute check first.",
    faqs: [
      ...consultFaqs,
      {
        question: "Will I be prescribed something on the consult?",
        answer:
          "Not automatically. The consult is a one-on-one conversation about your history and goals. Any care plan is decided with physician oversight.",
      },
    ],
    finalTitle: "Want your hormone health looked at in full? Start with a conversation.",
    finalBody: "See if a consult makes sense. About two minutes.",
  },

  "medical-weight-loss": {
    slug: "medical-weight-loss",
    path: "/medical-weight-loss",
    pageTag: "page-medical-weight-loss",
    contentName: "treatment-medical-weight-loss",
    quiz: "weight-loss",
    metaTitle: "Medical Weight Loss in Boca Raton",
    metaDescription:
      "Medical weight loss in Boca Raton, FL, with physician-overseen care from Liz Suarez. For adults 18 and older. Start with a 2-minute check.",
    eyebrow: "Medical Weight Loss · Physician-overseen care",
    notice: "For adults 18 and older.",
    title: "Medical weight loss in Boca Raton, built around your week.",
    sub: "When the diets, the apps, and the classes stopped working, start with the why. Then an introductory call so Liz Suarez can get to know you and see how we can help.",
    offersTitle: "What medical weight loss looks like here",
    offers: [
      {
        title: "A medically supervised plan",
        body: "Liz looks at history, routine, sleep, stress, and labs if they make sense. The plan may combine nutrition, lifestyle, and in-clinic care.",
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
    whyTitle: "A quick appointment looks at a few numbers. We look at the whole picture.",
    why: whyCommon,
    ctaNote: "Introductory call with Liz Suarez. A 2-minute check first. Adults 18 and older.",
    faqs: [
      ...consultFaqs,
      {
        question: "Is there an age requirement?",
        answer: "Yes. Adults 18 and older. Under 18, we stop before any contact details.",
      },
    ],
    finalTitle: "If nothing has changed, start with a real conversation.",
    finalBody: "See if a consult makes sense. About two minutes. Adults 18 and older.",
  },

  "lab-testing": {
    slug: "lab-testing",
    path: "/lab-testing",
    pageTag: "page-lab-testing",
    contentName: "treatment-lab-testing",
    quiz: "energy",
    metaTitle: "Functional Lab Testing in Boca Raton",
    metaDescription:
      "Functional lab testing in Boca Raton, FL, including heavy metal, mold exposure, and genetic health testing, read in full context. Start with a virtual consult.",
    eyebrow: "Functional Lab Testing · Physician-overseen care",
    title: "Functional lab testing, read in full context.",
    sub: "Heavy metal, mold exposure, and genetic health testing, reviewed alongside your history and bloodwork. Start with an introductory call so Liz Suarez can get to know you and see how we can help.",
    offersTitle: "Testing we can discuss on your consult",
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
    whyTitle: "A quick appointment looks at a few numbers. We look at the whole picture.",
    why: whyCommon,
    ctaNote: "Introductory call with Liz Suarez. A 2-minute check first.",
    faqs: [
      ...consultFaqs,
      {
        question: "Which tests would I need?",
        answer: "Only the ones that make sense for you. Liz recommends testing after reviewing your history.",
      },
    ],
    finalTitle: "Wondering which tests make sense? Start with a conversation.",
    finalBody: "See if a consult makes sense. About two minutes.",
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

export function treatmentQuizHref(page: TreatmentPage) {
  const audience = page.slug === "hormone-health" ? "women" : "neutral";
  return `/${page.quiz}/quiz?angle=${page.quiz}&audience=${audience}&from=${page.slug}`;
}
