import type { Faq } from "@/lib/content";
import { fitCallNote, treatmentHeroNote } from "@/config/treatment-pages";

/**
 * Premium concierge page draft (17 Dec 2026), modeled in spirit on a private
 * medicine homepage Matthew shared. All copy is original and PENDING LIZ'S
 * APPROVAL. Facts come only from yourholistichealthconcierge.com.
 *
 * 18 Dec 2026: Draft A hero locked in as the only hero ("A personal practitioner, only a text away.").
 *
 * Liz's feedback via Matthew (25 Dec 2026):
 * - Remove virtual-only care framing, with
 *   virtual or in-person care, physician-overseen (one physician clears each treatment).
 * - The complimentary call is a non-medical fit call with a staff member, to
 *   make sure it's the right fit. The call copy does not name Liz.
 * - Direct access for members: virtual or in-person care.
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
  metaTitle: "Concierge Care with Liz Suarez: Virtual or In-Person",
  metaDescription:
    "One-on-one care with Liz Suarez, your concierge practitioner, with virtual or in-person care overseen by a physician. Members get her direct phone number. Start with a complimentary call with a staff member.",
  eyebrow: "Holistic Health Concierge · Virtual or in-person care",
  title: "A personal practitioner, only a text away.",
  sub: "Liz Suarez, your concierge practitioner, works with you one on one and provides virtual or in-person care, tailored to your goals under the direct oversight of our physician. Members get her direct phone number and can text her when they need her.",
  heroNote: treatmentHeroNote,
  heroFacts: ["Direct access for members", "Virtual or in-person care", "Physician-overseen care", "One on one with Liz"],

  pillars: [
    {
      title: "Direct access to Liz",
      body: "Your concierge practitioner is Liz. Members get her direct phone number and can text her when they need her, with virtual or in-person care.",
    },
    {
      title: "Virtual or in-person care",
      body: "Liz, your concierge practitioner, can meet with you one on one, virtually or in person, whichever fits you.",
    },
    {
      title: "Physician-overseen care",
      body: "Your physician and Liz, your concierge practitioner, review your labs and history. Your physician clears you for each treatment and oversees you throughout your entire plan.",
    },
    {
      title: "Ongoing support",
      body: "One-on-one guidance and follow-through from Liz, your concierge practitioner, as your plan moves forward, not a single call and goodbye.",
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
    "Liz, your concierge practitioner, works with you one on one. She looks at the connection between mind, body, lifestyle, and preventive care, then brings wellness strategies, lifestyle support, and integrative care into one plan tailored to your goals under the direct oversight of our physician.",

  includesEyebrow: "Concierge care",
  includesTitle: "What your care with Liz can include",
  includes: [
    {
      title: "IV therapy and EBOO",
      body: "Vitamin, mineral, and hydration infusions, plus EBOO (Extracorporeal Blood Oxygenation and Ozonation), with options chosen after a health assessment.",
    },
    {
      title: "Comprehensive and functional bloodwork",
      body: "Liz does a full review of your labs alongside your history and how you feel day to day.",
    },
    {
      title: "Lyme disease, heavy metal, mold, and genetic testing",
      body: "Testing for Lyme disease and related co-infections, as well as environmental exposures and inherited factors that may affect your health.",
      href: "/lyme-disease",
      linkLabel: "Learn about Lyme disease testing",
    },
    {
      title: "Hormone health and peptide therapy",
      body: "Hormone support and peptide therapy planned with Liz, guided by your history and bloodwork, under the direct oversight of our physician.",
      href: "/peptide-therapy",
      linkLabel: "Learn about peptide therapy",
    },
    {
      title: "Medical weight loss",
      body: "A personalized plan built with Liz under the direct oversight of our physician, starting with what is behind your weight.",
    },
    {
      title: "Lifestyle and supplement coaching",
      body: "Support with nutrition, sleep, stress, and daily habits, with accountability along the way.",
    },
  ] as { title: string; body: string; href?: string; linkLabel?: string }[],
  includesNote: "Liz, your concierge practitioner, works with you one on one to build the plan under the direct oversight of our physician, choosing services that match your goals. There's no pressure to add anything else.",

  lizEyebrow: "Your concierge practitioner",
  lizTitle: "Liz, directly. One person who knows your story.",
  lizBody:
    "From your first visit, Liz Suarez, your concierge practitioner, takes care of you one on one throughout your plan, with virtual or in-person care. She takes the time to look at the whole picture, asks about your routine and history, and builds the plan with you under the direct oversight of our physician. If you become a member, you get her direct phone number, so you can text her when you need her.",

  membershipEyebrow: "OPTIONAL",
  membershipTitle: "Membership means direct access to Liz.",
  membershipBody:
    "Liz, your concierge practitioner, is only a text away: members get her direct phone number and can text her when they need her, with virtual or in-person care. Membership is optional. If you prefer individual services without a membership, that's welcome too.",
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
      body: "A staff member calls you for a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No medical questions, no pressure. The fit call is not a medical consultation. If you move forward with care, the consultation is included.",
    },
    {
      title: "Move forward at your own pace",
      body: "If you'd like to move ahead, Liz, your concierge practitioner, builds your plan around your history and labs under the direct oversight of our physician and walks you through your options, including optional membership with direct access to her.",
    },
  ],

  faqEyebrow: "Questions",
  faqTitle: "Before you reach out",
  faqs: [
    {
      question: "Is care only virtual?",
      answer:
        "No. Your concierge practitioner provides virtual or in-person care, overseen by a physician. A staff member will explain how our concierge services work on your complimentary call.",
    },
    {
      question: "Will I have direct access to Liz?",
      answer: `Liz Suarez, your concierge practitioner, takes care of you one on one throughout your plan. Members get her direct phone number and can text her when they need her, with virtual or in-person care. ${emergencyNote}`,
    },
    {
      question: "What does it cost?",
      answer:
        "Your first call is a complimentary call with a staff member, not a medical consultation. The staff member talks through your goals, explains how our concierge services work, and helps you decide if they're right for you. If you move forward with care, the consultation is included, and your options and pricing are walked through with you. There's no pressure to decide.",
    },
    {
      question: "Do I have to join a membership?",
      answer:
        "No. Membership is completely optional, and individual services are available without a membership commitment. Membership options are discussed with Liz if you decide to move forward.",
    },
    {
      question: "What happens after I request a complimentary call?",
      answer:
        "A staff member will call you for a complimentary call to talk through your goals and explain how our concierge services work. The fit call is not a medical consultation, and there's no pressure. If you decide to move forward, your options and pricing are walked through with you, and the consultation is included when you move forward with care.",
    },
    {
      question: "Do I need labs?",
      answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
    },
  ] satisfies Faq[],

  finalTitle: "Start with a complimentary call.",
  finalBody: `Leave your details below. A staff member will give you a complimentary call to talk through your goals, explain how our concierge services work, and help you decide if they're right for you. No pressure. ${fitCallNote}`,
} as const;
