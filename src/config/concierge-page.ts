import type { Faq } from "@/lib/content";
import { followUpContactStart } from "@/config/follow-up";

/**
 * Premium concierge page draft (17 Dec 2026), modeled in spirit on a private
 * medicine homepage Matthew shared. All copy is original and PENDING LIZ'S
 * APPROVAL. Facts come only from yourholistichealthconcierge.com.
 *
 * Membership prices on Liz's site ($4,500 to $10,500 a month) are deliberately
 * left off. Matthew decides whether to show them.
 */

export const conciergePath = "/concierge";
export const conciergePageTag = "page-concierge";
export const conciergeContentName = "concierge";

/** Same quiz the energy and treatment pages use. The page tag comes from the landing path. */
export const conciergeQuizHref = "/energy/quiz?angle=energy&audience=neutral&from=concierge";

export const conciergeCta = "Request an introductory call";

const consultCost = "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.";

export const concierge = {
  metaTitle: "Private Concierge Care in Boca Raton",
  metaDescription:
    "Personalized, concierge-level care with Liz Suarez in Boca Raton, FL. Start with a virtual consult.",
  eyebrow: "Holistic Health Concierge · Boca Raton",
  title: "Concierge care, built around you.",
  sub: "Personalized, integrative care with Liz Suarez, shaped by your history, your lifestyle, and your goals.",
  heroNote: `Start with an introductory call. ${followUpContactStart()} will get to know you and see how we can help.`,
  consultCost,
  heroFacts: ["One on one with Liz", "Consult by video", "By appointment only", "Clinic in Boca Raton"],

  pillars: [
    {
      title: "Care that isn't rushed",
      body: "Time to go through your history, your routine, and your questions properly.",
    },
    {
      title: "A plan made for you",
      body: "Your plan is tailored to your health goals, lifestyle, and medical history.",
    },
    {
      title: "The whole picture",
      body: "Mind, body, lifestyle, and preventive care, considered together rather than one piece at a time.",
    },
    {
      title: "Ongoing support",
      body: "Guidance and follow-through as your plan moves forward, not a single visit and goodbye.",
    },
  ],

  philosophyEyebrow: "Our philosophy",
  philosophyTitle: "Your vitality isn't an accident. It's a deliberate design.",
  philosophyProblems: [
    "Modern healthcare is fragmented and reactive",
    "Rushed appointments with no ownership",
    "Symptom treatment instead of root cause",
    "No accountability for long-term vitality",
  ],
  philosophyBody:
    "Holistic Health Concierge considers the connection between mind, body, lifestyle, and preventive care, then coordinates wellness strategies, lifestyle support, and integrative care into one plan tailored to your goals.",

  includesEyebrow: "Concierge care",
  includesTitle: "What a concierge relationship can include",
  includes: [
    {
      title: "IV and NAD therapy",
      body: "Vitamin, mineral, and hydration infusions, plus NAD IV, with formulas chosen after a health assessment.",
    },
    {
      title: "Comprehensive and functional bloodwork",
      body: "A fuller look at your labs, read alongside your history and how you feel day to day.",
    },
    {
      title: "Heavy metal, mold, and genetic testing",
      body: "Testing that looks at environmental exposures and inherited factors that may affect your health.",
    },
    {
      title: "Hormone health",
      body: "Hormone support guided by your history and bloodwork, decided with Liz.",
    },
    {
      title: "Medical weight loss",
      body: "A personalized plan that starts by looking at what is behind your weight.",
    },
    {
      title: "Lifestyle and supplement coaching",
      body: "Support with nutrition, sleep, stress, and daily habits, with accountability along the way.",
    },
  ],
  includesNote: "What belongs in your plan is decided with Liz on your consult.",

  lizEyebrow: "Your practitioner",
  lizTitle: "One person who knows your story.",
  lizBody:
    "From your first conversation, you work one on one with Liz Suarez. She takes the time to look at the whole picture, asks about your routine and history, and builds the plan with you.",

  membershipEyebrow: "Membership",
  membershipTitle: "Membership is optional.",
  membershipBody:
    "Some people choose ongoing concierge-level support. Others prefer individual services without a membership commitment. Both are welcome.",
  membershipLine: "Membership options are discussed on your consult.",

  stepsEyebrow: "Getting started",
  stepsTitle: "How it begins.",
  steps: [
    {
      title: "Take the 2-minute check",
      body: "A few plain questions about your routine, your history, and what you want to change.",
    },
    {
      title: "Talk with Liz by video",
      body: `${followUpContactStart()} will contact you to set up your one-on-one video consult. Plan on about an hour.`,
    },
    {
      title: "Decide on your plan together",
      body: "If you move ahead, your plan is built around your history and labs, with in-clinic visits in Boca Raton.",
    },
  ],

  faqEyebrow: "Questions",
  faqTitle: "Before you reach out",
  faqs: [
    {
      question: "What does the consult cost?",
      answer: consultCost,
    },
    {
      question: "Is the consult virtual?",
      answer:
        "Yes. You meet Liz one on one by video. In-clinic visits are in Boca Raton, FL, best within about a three-hour drive.",
    },
    {
      question: "Do I have to join a membership?",
      answer:
        "No. Membership is completely optional, and individual services are available without a membership commitment. Membership options are discussed on your consult.",
    },
    {
      question: "What happens after I fill in the check?",
      answer: `${followUpContactStart()} will contact you about your answers and your virtual consult.`,
    },
    {
      question: "Do I need labs?",
      answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
    },
  ] satisfies Faq[],

  finalTitle: "Start with your private consult.",
  finalBody: `Tell us a little about what you're looking for. ${followUpContactStart()} will contact you to set up your virtual consult.`,
} as const;

