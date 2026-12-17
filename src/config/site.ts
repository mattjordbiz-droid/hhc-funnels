import { followUpLandingStepLine } from "@/config/follow-up";
import type { Faq } from "@/lib/content";

export const site = {
  name: "Holistic Health Concierge",
  founder: "Liz",
  city: "Boca Raton, Florida",
  year: 2026,
  contactEmail: "Info@yourholistichealthconcierge.com",
  legalEffective: "December 11, 2026",
  cta: "See if a consult makes sense for you",
  /**
   * Landing page hero CTA and sticky bar. Sells the introductory call first;
   * the $150 consult price is disclosed further down (FAQ, how it begins).
   */
  landingCta: "See how we can help",
  /** Line under the landing page hero CTA. */
  landingHeroNote: "Introductory call with Liz Suarez. A 2-minute check first.",
  disclaimer:
    "This information isn't medical advice. Plans are determined after a consult. Individual results vary.",
  consult: {
    price: "$150",
    length: "Plan on about an hour.",
    credit: "Your $150 goes toward any treatment or bloodwork if you move ahead.",
  },
  consent:
    "Yes, text and email me about my consult. Message frequency varies. Message and data rates may apply. Reply STOP to opt out of texts. Consent isn't required to book, and it isn't a condition of care.",
} as const;

/** Liz is the practitioner. */
export const liz = {
  name: "Liz Suarez",
  role: "Practitioner",
  credentials: "",
  bio: "She asks about your routine and history, then builds the plan with you.",
} as const;

export const sharedFaqs: Faq[] = [
  {
    question: "Is the consult virtual?",
    answer:
      "Yes. You meet Liz one on one by video. Treatment is in person in Boca Raton, FL, best within about a three-hour drive.",
  },
  {
    question: "Where is treatment?",
    answer:
      "In person in Boca Raton, FL. The consult is virtual. Best within about a three-hour drive.",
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
    answer:
      "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
  },
];

export const howItWorks = [
  {
    title: "Take the 2-minute check",
    body: "A few plain questions, one screen at a time.",
  },
  {
    title: "Book your virtual consult",
    body: followUpLandingStepLine(),
  },
  {
    title: "Get your physician-overseen plan",
    body: "A physician-overseen plan. Treatment is in person in Boca Raton.",
  },
] as const;
