import type { Faq } from "@/lib/content";
import { fitCallNote } from "@/config/treatment-pages";

/**
 * Premium concierge page draft (17 Dec 2026), modeled in spirit on a private
 * medicine homepage Matthew shared. All copy is original and PENDING LIZ'S
 * APPROVAL. Facts come only from yourholistichealthconcierge.com.
 *
 * 18 Dec 2026: Draft A hero locked in as the only hero ("A personal practitioner, only a text away.").
 *
 * Liz's feedback via Matthew (25 Dec 2026):
 * - Remove virtual-only care framing, with
 *   virtual & in-person care and direct treatment with physicians.
 * - The complimentary call is a non-medical fit call with a staff member, to
 *   make sure it's the right fit. The call copy does not name Liz.
 * - Direct access for members: virtual & in-person care.
 * - "What your care with Liz can include": IV therapy drops NAD and adds
 *   EBOO; the hormone item adds peptide therapy (linked to /peptide-therapy).
 * - The membership section starts with OPTIONAL.
 *
 * Membership prices on Liz's site ($4,500 to $10,500 a month) are deliberately
 * left off. Matthew decides whether to show them.
 */

export const conciergePath = "/concierge";
export const conciergePageTag = "page-concierge";
export const conciergeContentName = "concierge";

/** The CTAs on this page scroll to the contact form instead of opening a quiz. */
export const conciergeRequestHref = "#request-call";

export const conciergeCta = "Request a complimentary call";

/** Direct access is part of the concierge membership, per Liz's feedback. */
const emergencyNote = "Direct access isn't for emergencies. If you have a medical emergency, call 911.";

export const concierge = {
  metaTitle: "Concierge Care with Liz Suarez: Virtual & In-Person",
  metaDescription:
    "Concierge care with Liz Suarez, with virtual & in-person care and direct treatment with physicians. Members get her direct phone number. Start with a complimentary call with a staff member.",
  eyebrow: "Holistic Health Concierge · Virtual & in-person care",
  title: "A personal practitioner, only a text away.",
  sub: "Members get Liz Suarez's direct phone number and can text her when they need her. Concierge care with virtual & in-person care and direct treatment with physicians.",
  heroNote: `Request a complimentary call with a staff member. ${fitCallNote.replace("This is a complimentary call with a staff member, not", "It's a fit call, not")}`,
  heroFacts: ["Direct access for members", "Virtual & in-person care", "Direct treatment with physicians", "One on one with Liz"],

  pillars: [
    {
      title: "Direct access to Liz",
      body: "Members get Liz's direct phone number and can text her when they need her, with virtual & in-person care.",
    },
    {
      title: "Virtual & in-person care",
      body: "Your care can happen virtually or in person, whichever fits you.",
    },
    {
      title: "Direct treatment with physicians",
      body: "Your treatment is led by physicians who review your history and labs and stay involved as your plan moves forward.",
    },
    {
      title: "Ongoing support",
      body: "Guidance and follow-through from Liz as your plan moves forward, not a single call and goodbye.",
    },
  ],

  philosophyEyebrow: "The philosophy",
  philosophyTitle: "Your vitality isn't an accident. It's a deliberate design.",
  philosophyProblems: [
    "Modern healthcare is fragmented and reactive",
    "Rushed appointments with no ownership",
    "Symptom treatment instead of root cause",
    "No accountability for long-term vitality",
  ],
  philosophyBody:
    "Liz looks at the connection between mind, body, lifestyle, and preventive care, then brings wellness strategies, lifestyle support, and integrative care into one plan tailored to your goals.",

  includesEyebrow: "Concierge care",
  includesTitle: "What your care with Liz can include",
  includes: [
    {
      title: "IV therapy and EBOO",
      body: "Vitamin, mineral, and hydration infusions, plus EBOO (Extracorporeal Blood Oxygenation and Ozonation), with options chosen after a health assessment.",
    },
    {
      title: "Comprehensive and functional bloodwork",
      body: "A fuller look at your labs, read alongside your history and how you feel day to day.",
    },
    {
      title: "Lyme disease, heavy metal, mold, and genetic testing",
      body: "Testing for Lyme disease and related co-infections, as well as environmental exposures and inherited factors that may affect your health.",
      href: "/lyme-disease",
      linkLabel: "Learn about Lyme disease testing",
    },
    {
      title: "Hormone health and peptide therapy",
      body: "Hormone support and peptide therapy guided by your history and bloodwork, decided with Liz and your physicians.",
      href: "/peptide-therapy",
      linkLabel: "Learn about peptide therapy",
    },
    {
      title: "Medical weight loss",
      body: "A personalized plan that starts by looking at what is behind your weight.",
    },
    {
      title: "Lifestyle and supplement coaching",
      body: "Support with nutrition, sleep, stress, and daily habits, with accountability along the way.",
    },
  ] as { title: string; body: string; href?: string; linkLabel?: string }[],
  includesNote: "What belongs in your plan is decided with Liz and your physicians.",

  lizEyebrow: "Your practitioner",
  lizTitle: "Liz, directly. One person who knows your story.",
  lizBody:
    "From your first conversation, you work one on one with Liz Suarez, with virtual & in-person care. She takes the time to look at the whole picture, asks about your routine and history, and builds the plan with you and your physicians. If you become a member, you get her direct phone number, so you can text her when you need her.",

  membershipEyebrow: "OPTIONAL",
  membershipTitle: "Membership means direct access to Liz.",
  membershipBody:
    "Members get Liz's direct phone number and can text her when they need her, with virtual & in-person care: a personal practitioner, only a text away. Membership is optional. If you prefer individual services without a membership, that's welcome too.",
  membershipLine: "Membership options are discussed with Liz if you decide to move forward.",
  membershipNote: emergencyNote,

  stepsEyebrow: "Getting started",
  stepsTitle: "How it begins.",
  steps: [
    {
      title: "Request a complimentary call",
      body: "Leave your name, phone, and email in the form on this page. No quiz needed.",
    },
    {
      title: "A complimentary call with a staff member",
      body: "A staff member calls you for a complimentary call to talk through what you're looking for and make sure concierge care is the right fit for you. The fit call is not a medical consultation. If you move forward with care, the consultation is included.",
    },
    {
      title: "Move forward at your own pace",
      body: "If you'd like to move ahead, your plan is built around your history and labs, and your options are walked through with you, including optional membership with direct access to Liz.",
    },
  ],

  faqEyebrow: "Questions",
  faqTitle: "Before you reach out",
  faqs: [
    {
      question: "Is care only virtual?",
      answer:
        "No. Your care includes virtual & in-person care, with direct treatment with physicians. A staff member will talk through how your care works on your complimentary call.",
    },
    {
      question: "Will I have direct access to Liz?",
      answer: `Members get Liz Suarez's direct phone number and can text her when they need her, with virtual & in-person care. ${emergencyNote}`,
    },
    {
      question: "What does it cost?",
      answer:
        "Your first call is a complimentary call with a staff member, not a medical consultation. On the call, a staff member talks through what you're looking for and makes sure concierge care is the right fit for you. If you move forward with care, the consultation is included, and your options and pricing are walked through with you. You decide whether you'd like to move forward after the call.",
    },
    {
      question: "Do I have to join a membership?",
      answer:
        "No. Membership is completely optional, and individual services are available without a membership commitment. Membership options are discussed with Liz if you decide to move forward.",
    },
    {
      question: "What happens after I request a complimentary call?",
      answer:
        "A staff member will call you for a complimentary call to make sure concierge care is the right fit for you. The fit call is not a medical consultation. If you decide to move forward, your options and pricing are walked through with you, and the consultation is included when you move forward with care.",
    },
    {
      question: "Do I need labs?",
      answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
    },
  ] satisfies Faq[],

  finalTitle: "Start with a complimentary call.",
  finalBody: `Leave your details below. A staff member will call you for a complimentary call to get to know what you're looking for and make sure concierge care is the right fit for you. ${fitCallNote}`,
} as const;
