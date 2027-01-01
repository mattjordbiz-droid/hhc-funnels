import type { Faq } from "@/lib/content";
import { adsTreatmentTags } from "@/config/ads-treatment-paths";

/**
 * Google Search treatment landing pages (draft, 17 Dec 2026).
 *
 * Launch pass (18 Dec 2026): same editorial design as /concierge, hero sells
 * the introductory call with no price.
 *
 * Liz's feedback via Matthew (25 Dec 2026):
 * - Care is not virtual-only: virtual or in-person care, with
 *   physician-overseen care (one physician). No virtual-only framing.
 * - The complimentary call is a non-medical fit call with a staff member, to
 *   make sure this is the right fit. The call copy does not name Liz.
 * - /iv-therapy does not specify NAD and offers a "Show all IV options" popup.
 * - /bloodwork: "normal" ranges are not optimized, more markers than most
 *   physicians ever run, environmental testing, and a testing options popup.
 * - /medical-weight-loss, /hormone-health and the new /peptide-therapy stress
 *   ongoing physician supervision instead of a prescription with no follow-up.
 * - /hormone-health links to /peptide-therapy and mentions the quarterly
 *   follow-up hormone panel.
 * - /lab-testing adds Lyme disease and environmental testing.
 *
 * Matthew (29 Dec 2026): new /lyme-disease page, sourced from
 * yourholistichealthconcierge.com/lyme-disease-testing/.
 *
 * Option lists and breakdowns come from yourholistichealthconcierge.com.
 * NAD IV Therapy is on her IV menu but is left out here on Matthew's
 * instruction (25 Dec 2026). Every page names a treatment, so all copy here
 * is PENDING LIZ'S APPROVAL. No links to the main site.
 */

export type TreatmentSlug =
  | "iv-therapy"
  | "bloodwork"
  | "hormone-health"
  | "medical-weight-loss"
  | "lab-testing"
  | "peptide-therapy"
  | "lyme-disease";

export type OptionMenu = {
  buttonLabel: string;
  eyebrow: string;
  title: string;
  intro?: string;
  options: { title: string; body: string }[];
  footnote?: string;
  testId: string;
};

export type TreatmentPage = {
  slug: TreatmentSlug;
  path: `/${TreatmentSlug}`;
  /** Tag added to the lead in the CRM. Neutral, no health detail beyond the page. */
  pageTag: string;
  /** Meta ViewContent name. */
  contentName: string;
  /** Angle sent with the contact form lead. */
  quiz: "energy" | "weight-loss";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  notice?: string;
  title: string;
  sub: string;
  heroFacts: string[];
  /** Short sourcing note for compounded medications. */
  trustNote?: string;
  offersEyebrow: string;
  offersTitle: string;
  offers: { title: string; body: string }[];
  /** Optional "Show all ... options" popup under the offers. */
  optionsMenu?: OptionMenu;
  approachTitle: string;
  approach: string[];
  /** Optional callout with an internal link, for example to /peptide-therapy. */
  related?: { eyebrow: string; title: string; body: string; href: string; label: string };
  whyTitle: string;
  why: { title: string; body: string }[];
  lizBody: string;
  faqs: Faq[];
  finalTitle: string;
  finalBody: string;
};

export const treatmentCta = "Request a complimentary call";

/**
 * Complimentary call framing for all Google pages (Liz, 25 Dec 2026): a
 * non-medical fit call with a staff member. Never names Liz.
 */
export const fitCallNote =
  "This is a complimentary call with a staff member, not a medical consultation. It's to make sure this is the right fit for you.";

export const treatmentHeroNote =
  "Book a complimentary discovery call. A staff member will talk through your goals, explain what we have to offer, and together we will decide if our concierge practice is the right fit for you. This is not a medical consultation.";

export const treatmentStepsEyebrow = "Getting started";
export const treatmentStepsTitle = "How it begins.";

export const treatmentSteps = [
  {
    title: "Request a complimentary call",
    body: "Leave your name, phone, and email in the form on this page to connect with our concierge staff. No quiz needed.",
  },
  {
    title: "A complimentary call with a staff member",
    body: "A staff member calls you for a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No medical questions, no pressure. The fit call is not a medical consultation. If you move forward with treatment, the consultation is included.",
  },
  {
    title: "Move forward at your own pace",
    body: "If you'd like to move ahead, Liz, your concierge practitioner, builds your plan around your history, your labs, and your goals under the direct oversight of our physician, with follow-up along the way.",
  },
] as const;

const consultFaqs: Faq[] = [
  {
    question: "What happens on the complimentary call?",
    answer:
      "A staff member calls you for a complimentary call to talk through your goals and explain how our concierge services work, so you can decide if they're right for you. No medical questions, no pressure. The fit call is not a medical consultation. Your concierge practitioner provides virtual or in-person care, overseen by a physician.",
  },
  {
    question: "What does it cost?",
    answer:
      "Your first call is a complimentary call with a staff member, not a medical consultation. The staff member talks through your goals, explains how our concierge services work, and helps you decide if they're right for you. If you move forward with treatment, the consultation is included, and your concierge practitioner walks you through treatment options and pricing. There's no pressure to decide.",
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
    body: "Liz goes through a full panel with you one on one, reading your results against optimized ranges, so the plan isn't a guess.",
  },
  {
    title: "Physician-overseen care",
    body: "Our physician and Liz, your concierge practitioner, review your labs and history. Our physician clears you for each treatment and oversees you throughout your entire plan.",
  },
  {
    title: "Virtual or in-person care",
    body: "Virtual or in-person care, whichever fits your life.",
  },
];

const whyTitle = "A quick appointment looks at a few numbers. Liz, your concierge practitioner, looks at the whole picture.";

const careFacts = ["Complimentary call", "Virtual or in-person care", "Physician-overseen care"];

const lizIntro =
  "From your first visit, Liz Suarez, your concierge practitioner, takes care of you one on one throughout your plan. She takes the time to look at your routine and history and builds the plan tailored for you under the direct oversight of our physician, with virtual or in-person care and follow-up along the way.";

const fullReviewTitle = "A quick appointment looks at a few numbers. Liz, your concierge practitioner, reviews the whole picture.";

const fullReviewWhy = whyCommon.map((point, index) =>
  index === 1
    ? {
        title: point.title,
        body: "Liz does the full review of your comprehensive panel one on one with you, looking at your results, your history, and your routine together.",
      }
    : point,
);

/**
 * IV options listed on yourholistichealthconcierge.com (IV Therapies menu and
 * service pages), with short breakdowns from those pages. NAD IV Therapy is on
 * her menu but omitted here on Matthew's instruction (25 Dec 2026). Methylene
 * Blue IV Therapy is listed twice on her IV Therapies page and once here.
 */
export const ivOptionsMenu: OptionMenu = {
  buttonLabel: "Show all IV options",
  eyebrow: "IV therapy",
  title: "All IV options",
  intro: "IV options offered at the practice, with a short breakdown. Liz, your concierge practitioner, talks through which options may fit your goals after a health assessment.",
  testId: "iv-options",
  options: [
    {
      title: "IV Vitamin Therapy",
      body: "Vitamins, minerals, antioxidants, and fluids delivered by IV drip, with a customized formula based on your history and goals. Common infusions include hydration, energy support, immune support, antioxidant and detox, and the Myers' Cocktail.",
    },
    {
      title: "High-Dose Vitamin C IV Therapy",
      body: "Concentrated vitamin C delivered directly into the bloodstream, often used to support immune health, antioxidant protection, and cellular function.",
    },
    {
      title: "EBOO IV Therapy (Extracorporeal Blood Oxygenation and Ozonation)",
      body: "An advanced detoxification and oxygenation treatment designed to support the body's natural detoxification processes, circulation, and oxygen delivery.",
    },
    {
      title: "IV Ozone Therapy",
      body: "A small amount of blood is drawn, exposed to a controlled mixture of oxygen and ozone, and returned through an IV line. Sessions usually take about 45 to 60 minutes.",
    },
    {
      title: "Plaquex IV Therapy",
      body: "A phosphatidylcholine-based infusion used in cardiovascular and longevity wellness programs to support vascular health and circulation.",
    },
    {
      title: "IV Chelation Therapy",
      body: "A chelating agent is given by IV to bind certain heavy metals and toxins so the body can remove them. Given under medical supervision.",
    },
    {
      title: "Methylene Blue IV Therapy",
      body: "A carefully controlled dose of pharmaceutical-grade methylene blue given by IV, used in integrative and longevity medicine to support cellular energy, cognitive function, and metabolic health.",
    },
    {
      title: "CBD IV Therapy",
      body: "Cannabidiol delivered directly into the bloodstream by IV infusion, used to support relaxation, recovery, and overall balance.",
    },
    {
      title: "Procaine IV Therapy",
      body: "Procaine, originally developed as a local anesthetic, given by IV in carefully monitored protocols to support cellular health, circulation, and overall wellness.",
    },
    {
      title: "Exosomes IV Therapy",
      body: "A regenerative IV treatment using exosomes, tiny vesicles that cells use for cell-to-cell signaling, to support cellular communication and tissue repair.",
    },
  ],
  footnote: "Our physician reviews your labs and health history and clears you before each IV treatment.",
};

/**
 * Testing options on yourholistichealthconcierge.com: the Environmental &
 * Infectious Burden Testing menu (heavy metal, mold, Lyme disease, genetic),
 * the biomarker areas on the Advanced Lab Testing page, and parasitic
 * infections, which her FAQ lists under environmental and infectious testing.
 */
export const testingOptionsMenu: OptionMenu = {
  buttonLabel: "Show all testing options",
  eyebrow: "Bloodwork and testing",
  title: "All testing options",
  intro: "The testing offered at the practice, with a short breakdown. Your concierge practitioner helps determine which tests are appropriate and puts together a personalized treatment plan based on lab results and symptoms under the direct oversight of our physician.",
  testId: "testing-options",
  options: [
    {
      title: "Advanced lab testing and biomarker assessments",
      body: "Expanded laboratory evaluations that can look at metabolic function, blood sugar regulation, lipid and cardiovascular health, nutritional status, hormonal balance, inflammation, liver and kidney function, and blood counts.",
    },
    {
      title: "Hormone and wellness assessments",
      body: "Hormone testing when clinically appropriate, which may include reproductive hormones, thyroid-related markers, and metabolic indicators.",
    },
    {
      title: "Heavy metal toxicity testing",
      body: "Evaluates heavy metals such as mercury, lead, arsenic, and cadmium that can build up in the body through environmental exposure.",
    },
    {
      title: "Mold toxicity testing",
      body: "Evaluates biomarkers related to mold exposure and mycotoxins. Methods may include urine mycotoxin analysis, blood markers, and immune response markers.",
    },
    {
      title: "Lyme disease testing",
      body: "Looks for antibodies and biological markers associated with Lyme infection and related co-infections from tick-borne bacteria.",
    },
    {
      title: "Environmental and infectious burden testing",
      body: "Looks at hidden environmental toxins, pathogens, and infectious agents, including bacterial, viral, fungal, and parasitic infections, that may affect long-term health.",
    },
    {
      title: "Genetic health testing",
      body: "Analyzes gene variants involved in detoxification pathways, nutrient metabolism, inflammatory responses, and hormone regulation. Usually a saliva sample or cheek swab.",
    },
  ],
  footnote: "Liz, your concierge practitioner, does a full review of your comprehensive panel alongside your history, symptoms, and goals.",
};

export const treatmentPages: Record<TreatmentSlug, TreatmentPage> = {
  "iv-therapy": {
    slug: "iv-therapy",
    path: "/iv-therapy",
    pageTag: "page-iv-therapy",
    contentName: "treatment-iv-therapy",
    quiz: "energy",
    metaTitle: "IV Therapy in Boca Raton",
    metaDescription:
      "Physician-overseen IV vitamin therapy, EBOO, and more IV options in Boca Raton, FL, with support from your concierge practitioner. Start with a complimentary call with a staff member.",
    eyebrow: "IV Therapy · Virtual or in-person care",
    title: "IV therapy in Boca Raton, planned around you.",
    sub: "IV vitamin therapy, EBOO, and more, with formulas tailored to your goals by your concierge practitioner after a health assessment, under the direct oversight of our physician. Your first step is a complimentary call with a staff member. No pressure.",
    heroFacts: ["Complimentary call", "Physician-overseen care", "IV visits in Boca Raton"],
    offersEyebrow: "IV therapy",
    offersTitle: "IV options to explore with your concierge practitioner",
    offers: [
      {
        title: "IV vitamin therapy",
        body: "Vitamins, minerals, antioxidants, and fluids delivered by IV drip. Options include hydration, energy, immune support, and the Myers' Cocktail.",
      },
      {
        title: "EBOO IV therapy",
        body: "Extracorporeal Blood Oxygenation and Ozonation is an advanced detoxification and oxygenation treatment that your concierge practitioner can talk through with you to see whether it fits your goals.",
      },
      {
        title: "Methylene blue IV therapy",
        body: "A carefully controlled methylene blue infusion that your concierge practitioner can talk through with you to see whether it fits your goals.",
      },
    ],
    optionsMenu: ivOptionsMenu,
    approachTitle: "Start with the why, not a drip.",
    approach: [
      "Many people look at IV therapy when energy, recovery, or hydration feel off.",
      "A quick IV visit can help for a day. Liz, your concierge practitioner, starts by asking what's behind how you feel, looking at your history and, when it makes sense, your bloodwork. If IV therapy fits your plan, our physician clears you for it first.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Where does IV therapy happen?",
        answer:
          "In person in Boca Raton, FL, once our physician has cleared you for the treatment. Your first step is a complimentary call with a staff member, not a medical consultation.",
      },
      {
        question: "How is the IV formula chosen?",
        answer:
          "It starts with a health assessment. Liz, your concierge practitioner, gets to know your history and goals and selects a customized formula for you under the direct oversight of our physician, who clears you before treatment begins.",
      },
    ],
    finalTitle: "Thinking about IV therapy? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
  },

  bloodwork: {
    slug: "bloodwork",
    path: "/bloodwork",
    pageTag: "page-bloodwork",
    contentName: "treatment-bloodwork",
    quiz: "energy",
    metaTitle: "Physician-Overseen Comprehensive Bloodwork",
    metaDescription:
      "Comprehensive bloodwork with more markers than most physicians ever run, read against optimized ranges, plus environmental testing. Your concierge practitioner reviews the whole picture. Start with a complimentary call with a staff member.",
    eyebrow: "Comprehensive Bloodwork · Virtual or in-person care",
    title: "Comprehensive bloodwork, read against your goals.",
    sub: "More markers than most physicians ever run, read against optimized ranges. Your concierge practitioner reviews the whole picture with you. Start with a complimentary call with a staff member.",
    heroFacts: careFacts,
    offersEyebrow: "Bloodwork",
    offersTitle: "What comprehensive bloodwork covers",
    offers: [
      {
        title: "More markers than most physicians ever run",
        body: "A fuller panel across hormones, thyroid, metabolic, nutrient, inflammation, and organ health, as appropriate for you, so less gets missed.",
      },
      {
        title: "\"Normal\" ranges are not optimized",
        body: "Standard \"normal\" lab ranges are broad population averages. A result inside the normal range isn't always optimal, so your results are read against optimized ranges and your symptoms.",
      },
      {
        title: "Environmental testing",
        body: "Environmental testing for heavy metals, diseases, and parasites, plus mold exposure, when it helps answer a question about your health.",
      },
    ],
    optionsMenu: testingOptionsMenu,
    approachTitle: "A normal result doesn't always mean optimal.",
    approach: [
      "Some people are told their labs were normal and still don't feel like themselves. \"Normal\" ranges are not optimized: they're wide ranges built from population averages, not a picture of optimal health.",
      "Liz, your concierge practitioner, does a full review of your comprehensive panel, looking at your history, your routine, and your labs together, so the next step is based on the whole picture. Any treatment is cleared and overseen by our physician.",
    ],
    whyTitle: fullReviewTitle,
    why: fullReviewWhy,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Is bloodwork included?",
        answer:
          "No. Labs are ordered only if they make sense for you, and they're billed based on what's needed.",
      },
      {
        question: "My labs were called normal. Why test again?",
        answer:
          "Because \"normal\" ranges are not optimized. They're broad population averages, and a result inside the range can still be far from optimal for you. Liz, your concierge practitioner, reviews your comprehensive panel against optimized ranges and how you feel, and walks you through your results.",
      },
    ],
    finalTitle: "Want your labs read in full context? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
  },

  "hormone-health": {
    slug: "hormone-health",
    path: "/hormone-health",
    pageTag: "page-hormone-health",
    contentName: "treatment-hormone-health",
    quiz: "energy",
    metaTitle: "Physician-Overseen Hormone Health for Women",
    metaDescription:
      "Physician-overseen hormone health and hormone replacement therapy for women, with ongoing support from your concierge practitioner and a quarterly follow-up hormone panel. Start with a complimentary call with a staff member.",
    eyebrow: "Hormone Health · Virtual or in-person care",
    title: "Hormone health for women, looked at in full.",
    sub: "Hormone replacement therapy and hormone support, guided by your history and bloodwork, with your concierge practitioner supporting you over time. Start with a complimentary call with a staff member. No pressure.",
    heroFacts: careFacts,
    offersEyebrow: "Hormone health",
    offersTitle: "How your concierge practitioner approaches hormone health",
    offers: [
      {
        title: "Hormone bloodwork",
        body: "Hormone and thyroid markers, read against optimized ranges, when labs make sense for you.",
      },
      {
        title: "Ongoing supervision, not just a prescription",
        body: "Too often, hormone treatment is a prescription with no ongoing help, support, or management. Here, Liz, your concierge practitioner, checks in with you and adjusts your plan with you over time, under the direct oversight of our physician.",
      },
      {
        title: "Quarterly follow-up hormone panel",
        body: "Patients have a quarterly follow-up hormone panel to make sure they're dosed appropriately, so dosing isn't left unchecked.",
      },
    ],
    approachTitle: "Tired, foggy, or not feeling like yourself?",
    approach: [
      "Changes in sleep, energy, mood, or weight can have more than one cause, and hormones are one part of the picture.",
      "Many places write a hormone prescription and send you off with no ongoing help, support, or management. Without proper supervision, dosing can end up too high, too low, or never checked again.",
      "Under the direct oversight of our physician, Liz, your concierge practitioner, starts with your full history and labs, builds one tailored plan around what's behind how you feel, and follows up with a quarterly hormone panel to make sure you're dosed appropriately.",
    ],
    related: {
      eyebrow: "Related care",
      title: "Peptide therapy",
      body: "Peptide therapy is often part of the conversation alongside hormone health. Like hormone care, it's planned with Liz under the direct oversight of our physician.",
      href: "/peptide-therapy",
      label: "Learn about peptide therapy",
    },
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Will I be prescribed something?",
        answer:
          "Not automatically. Liz, your concierge practitioner, starts with a one-on-one conversation about your history and goals. If treatment is a fit, our physician clears you before it begins, and she follows up over time with a quarterly hormone panel.",
      },
      {
        question: "How is my dose checked?",
        answer:
          "Patients have a quarterly follow-up hormone panel to make sure they're dosed appropriately. Liz, your concierge practitioner, goes through the results with you and adjusts your plan if needed, under the direct oversight of our physician.",
      },
    ],
    finalTitle: "Want your hormone health looked at in full? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
  },

  "medical-weight-loss": {
    slug: "medical-weight-loss",
    path: "/medical-weight-loss",
    pageTag: "page-medical-weight-loss",
    contentName: "treatment-medical-weight-loss",
    quiz: "weight-loss",
    metaTitle: "Physician-Overseen Medical Weight Loss, Tailored to You",
    metaDescription:
      "Medical weight loss tailored to you, with GLP-1 medications and other options, physician-overseen care, and a first-month check-in with your concierge practitioner. For adults 18 and older. Start with a complimentary call with a staff member.",
    eyebrow: "Medical Weight Loss · Virtual or in-person care",
    notice: "For adults 18 and older.",
    title: "Medical weight loss, tailored to you.",
    sub: "The diets, the apps, and the classes didn't work because they weren't tailored to you. Start with a complimentary call with a staff member to talk through your goals and see how our concierge services can fit your life.",
    heroFacts: careFacts,
    offersEyebrow: "Medical weight loss",
    offersTitle: "What medical weight loss looks like here",
    offers: [
      {
        title: "Ongoing help, support, and management",
        body: "Everyone is prescribing Ozempic and other GLP-1 medications, often with no ongoing help, support, or management. Here, your plan is cleared and overseen by our physician, and supervised appropriately by Liz, your concierge practitioner, from the start.",
      },
      {
        title: "A first-month check-in",
        body: "If you're starting GLP-1 medications, your concierge practitioner checks in during your first month to make sure your plan is tailored to you and won't harm you.",
      },
      {
        title: "A tailored, monitored plan",
        body: "Liz, your concierge practitioner, looks at your history, routine, sleep, stress, and labs if they make sense. The plan may combine nutrition, lifestyle, and medication, and is adjusted with you over time under the direct oversight of our physician.",
      },
      {
        title: "GLP-1 options",
        body: "If GLP-1s are part of your plan, options include compounded semaglutide and compounded tirzepatide. Liz explains each option, and our physician clears you before treatment begins.",
      },
    ],
    trustNote: "The GLP-1 options offered here are compounded by a licensed pharmacy only, with a prescription. Never 'research use only' products.",
    approachTitle: "It's not you.",
    approach: [
      "You've done the diets, the apps, and the classes. It worked for a while, then the effort stopped showing. Those approaches weren't tailored to you, so Liz, your concierge practitioner, starts by getting to know you one on one.",
      "Everyone is prescribing Ozempic and other GLP-1s, often with no ongoing help, support, or management. Without proper supervision, people can end up losing weight too fast or not at all, which can have a negative impact on the body.",
      "That's why your concierge practitioner checks in during your first month of GLP-1 treatment, to make sure your plan is tailored to you and won't harm you. Your concierge practitioner also supervises your plan appropriately over time, while our physician oversees your care.",
    ],
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Is there an age requirement?",
        answer: "Yes. Adults 18 and older.",
      },
      {
        question: "What happens in the first month of GLP-1 treatment?",
        answer:
          "If you start GLP-1 treatment, your concierge practitioner checks in with you during the first month. Your concierge practitioner talks through how you're responding and makes sure your plan is tailored to you and won't harm you. If anything needs to change, our physician oversees the adjustment.",
      },
    ],
    finalTitle: "If nothing has changed, start with a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote} Adults 18 and older.`,
  },

  "lab-testing": {
    slug: "lab-testing",
    path: "/lab-testing",
    pageTag: "page-lab-testing",
    contentName: "treatment-lab-testing",
    quiz: "energy",
    metaTitle: "Physician-Overseen Functional Lab Testing",
    metaDescription:
      "Functional lab testing, including Lyme disease, environmental, heavy metal, mold exposure, and genetic health testing, reviewed in full by your concierge practitioner. Start with a complimentary call with a staff member.",
    eyebrow: "Functional Lab Testing · Virtual or in-person care",
    title: "Functional lab testing, read in full context.",
    sub: "Lyme disease, environmental, heavy metal, mold exposure, and genetic health testing, reviewed by your concierge practitioner alongside your history and bloodwork. Start with a complimentary call with a staff member. No pressure.",
    heroFacts: careFacts,
    offersEyebrow: "Lab testing",
    offersTitle: "Testing to explore with your concierge practitioner",
    offers: [
      {
        title: "Lyme disease testing",
        body: "Looks for markers associated with Lyme disease and related tick-borne infections. Liz, your concierge practitioner, reviews the results alongside your symptoms and history.",
      },
      {
        title: "Environmental testing",
        body: "Environmental and infectious burden testing for heavy metals, mold exposure, and infections, including parasitic infections, that may affect your health.",
      },
      {
        title: "Heavy metal testing",
        body: "Looks at heavy metals such as mercury, lead, arsenic, and cadmium that may build up in the body over time.",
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
      "Liz, your concierge practitioner, starts by learning about your health history and goals, then helps determine which tests are appropriate, such as Lyme disease or environmental testing, under the direct oversight of our physician. She then does a full review of your comprehensive panel alongside your other results, your routine, and your symptoms.",
      "The goal is one clear next step, not a stack of reports. If treatment is recommended, our physician clears you before it begins and oversees your care.",
    ],
    related: {
      eyebrow: "Related care",
      title: "Lyme disease testing",
      body: "Advanced Lyme disease and co-infection testing, reviewed by Liz, your concierge practitioner, alongside your history, for people with lingering symptoms that haven't been explained.",
      href: "/lyme-disease",
      label: "Learn about Lyme disease testing",
    },
    whyTitle: fullReviewTitle,
    why: fullReviewWhy,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "Which tests would I need?",
        answer: "Only the ones that make sense for you. Liz, your concierge practitioner, looks at your history and goals and helps determine which tests are appropriate under the direct oversight of our physician.",
      },
    ],
    finalTitle: "Wondering which tests make sense? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
  },

  "peptide-therapy": {
    slug: "peptide-therapy",
    path: "/peptide-therapy",
    pageTag: "page-peptide-therapy",
    contentName: "treatment-peptide-therapy",
    quiz: "energy",
    metaTitle: "Physician-Overseen Compounded Peptide Therapy",
    metaDescription:
      "Physician-overseen peptide therapy planned around your history and goals, with follow-up from your concierge practitioner. Start with a complimentary call with a staff member.",
    eyebrow: "Peptide Therapy · Virtual or in-person care",
    title: "Peptide therapy, tailored to you.",
    sub: "Personalized peptide protocols, built by your concierge practitioner around your history and goals under the direct oversight of our physician, with support along the way. Start with a complimentary call with a staff member. No pressure.",
    heroFacts: careFacts,
    offersEyebrow: "Peptide therapy",
    offersTitle: "How your concierge practitioner approaches peptide therapy",
    offers: [
      {
        title: "A personalized peptide protocol",
        body: "Peptides are short chains of amino acids that act as signaling molecules in the body. Liz, your concierge practitioner, puts together a protocol around your goals, such as recovery, metabolic balance, or hormone signaling, under the direct oversight of our physician. Our physician reviews your labs and history and clears you before you start.",
      },
      {
        title: "Ongoing help, support, and monitoring",
        body: "Peptides are too often handed out with no ongoing help, support, or monitoring. Here, your treatment is supervised appropriately by Liz, your concierge practitioner, with follow-up visits to track progress and refine your protocol under the direct oversight of our physician.",
      },
      {
        title: "Options to discuss with your concierge practitioner",
        body: "Peptide options offered at the practice include BPC-157 and PT-141. Liz can talk through which, if any, may fit your goals.",
      },
    ],
    trustNote: "Compounded by a licensed pharmacy only, with a prescription. Never 'research use only' peptides.",
    approachTitle: "A protocol is only as good as the follow-up.",
    approach: [
      "Many places hand out peptides with no ongoing help, support, or management. Without proper supervision, a protocol can be the wrong fit, dosed poorly, or never checked again, which can have a negative impact on the body.",
      "Liz, your concierge practitioner, starts with a detailed health evaluation, builds a tailored plan around your history and goals, and follows up to make sure your protocol still fits you, all under the direct oversight of our physician.",
    ],
    related: {
      eyebrow: "Related care",
      title: "Hormone health",
      body: "Peptide therapy is often discussed alongside hormone health, where patients have a quarterly follow-up hormone panel to make sure they're dosed appropriately.",
      href: "/hormone-health",
      label: "Learn about hormone health",
    },
    whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "How is peptide therapy monitored?",
        answer:
          "At follow-up visits, Liz, your concierge practitioner, checks in on your progress and refines your protocol when necessary, so your plan stays tailored to you and supervised appropriately, under the direct oversight of our physician.",
      },
      {
        question: "Will I be prescribed something?",
        answer:
          "Not automatically. Liz, your concierge practitioner, starts with a health evaluation and talks through your options. If a peptide protocol is right for you, our physician reviews your labs and history and clears you before you begin.",
      },
    ],
    finalTitle: "Curious about peptide therapy? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
  },
  "lyme-disease": {
    slug: "lyme-disease",
    path: "/lyme-disease",
    pageTag: "page-lyme-disease",
    contentName: "treatment-lyme-disease",
    quiz: "energy",
    metaTitle: "Physician-Overseen Lyme Disease and Co-Infection Testing",
    metaDescription: "Advanced Lyme disease and co-infection testing, reviewed by your concierge practitioner alongside your history, with virtual or in-person care. Start with a complimentary call with a staff member.",
    eyebrow: "Lyme Disease Testing · Virtual or in-person care",
    title: "Lingering symptoms, but told your labs are normal?",
    sub: "If fatigue, joint pain, or brain fog continue without a clear explanation, your concierge practitioner can talk with you about whether advanced Lyme disease and co-infection testing makes sense. Start with a complimentary call with a staff member. No pressure.",
    heroFacts: careFacts,
    offersEyebrow: "Lyme disease testing",
    offersTitle: "Testing and care from your concierge practitioner",
    offers: [
      {
        title: "Lyme and co-infection testing",
        body: "Advanced testing looks for markers associated with Borrelia bacteria, which cause Lyme disease, and for tick-borne co-infections such as Babesia, Bartonella, Ehrlichia, and Anaplasma. Methods may include antibody testing, advanced immune response markers, and molecular testing for bacterial DNA."
      },
      {
        title: "Environmental and infectious burden testing",
        body: "Looks at environmental toxins, pathogens, and infectious agents, including bacterial, viral, fungal, and parasitic infections, that may affect long-term health."
      },
      {
        title: "A full review and an ongoing plan",
        body: "Your concierge practitioner helps determine which tests are appropriate and puts together a personalized treatment plan based on lab results and symptoms under the direct oversight of our physician. If testing identifies Lyme infection or related markers, a personalized plan may focus on immune support, infection management, and restoring metabolic balance, with virtual or in-person care and follow-up along the way."
      }
    ],
    approachTitle: "The same symptoms can have many different causes.",
    approach: [
      "Lyme disease is a bacterial infection transmitted by infected ticks. It may be associated with persistent fatigue, joint pain or muscle aches, brain fog or memory difficulty, headaches, migrating pain, sensitivity to light or sound, and sleep disturbances. These symptoms overlap with many other conditions.",
      "Liz, your concierge practitioner, starts with your health history, including any tick bites, time spent outdoors, and previous test results, and suggests testing only if it makes sense for you, under the direct oversight of our physician."
    ],
    related: {
      eyebrow: "Related care",
      title: "Functional lab testing",
      body: "A broader range of testing, including environmental, heavy metal, mold exposure, and genetic health testing, reviewed alongside your history and bloodwork.",
      href: "/lab-testing",
      label: "Learn about functional lab testing"
    },
    whyTitle: whyTitle,
    why: whyCommon,
    lizBody: lizIntro,
    faqs: [
      ...consultFaqs,
      {
        question: "How is Lyme disease testing performed?",
        answer: "Lyme disease testing uses blood tests that detect antibodies, immune markers, or bacterial DNA. Liz, your concierge practitioner, reviews your history to help determine which tests are appropriate under the direct oversight of our physician."
      },
      {
        question: "What are tick-borne co-infections?",
        answer: "Ticks can carry more than one infectious pathogen. Co-infections associated with tick-borne diseases include Babesia, Bartonella, Ehrlichia, and Anaplasma, and testing often evaluates several pathogens at the same time."
      },
      {
        question: "Who might consider Lyme disease testing?",
        answer: "If you have unexplained, ongoing symptoms, know you've been exposed to ticks, or noticed symptoms after time outdoors, Liz, your concierge practitioner, is happy to talk through Lyme disease testing with you."
      },
      {
        question: "What happens after testing identifies Lyme infection or related markers?",
        answer: "Liz, your concierge practitioner, goes through the results with you and, if appropriate, puts together a personalized treatment plan based on lab results and symptoms under the direct oversight of our physician. Our physician clears you for each treatment and oversees your care. Such plans often focus on immune support, infection management, and restoring metabolic balance."
      }
    ],
    finalTitle: "Curious about Lyme disease testing? Get a complimentary call.",
    finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`
  },
};

export const treatmentSlugs = Object.keys(treatmentPages) as TreatmentSlug[];

/** CRM page tag for a lead whose first landing page was a treatment page. */
export function treatmentPageTag(landingPath: string): string | null {
  const clean = landingPath.split("?")[0]?.replace(/\/+$/, "") ?? "";
  for (const page of Object.values(treatmentPages)) {
    if (page.path === clean) return page.pageTag;
  }
  if (Object.prototype.hasOwnProperty.call(adsTreatmentTags, clean)) return adsTreatmentTags[clean];
  return null;
}

/** The CTAs on these pages scroll to the contact form instead of opening a quiz. */
export const treatmentRequestHref = "#request-call";
