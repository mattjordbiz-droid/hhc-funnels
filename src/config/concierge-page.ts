import type { Faq } from "@/lib/content";
import { followUpContactStart } from "@/config/follow-up";

/**
 * Premium concierge page draft (17 Dec 2026), modeled in spirit on a private
 * medicine homepage Matthew shared. All copy is original and PENDING LIZ'S
 * APPROVAL. Facts come only from yourholistichealthconcierge.com.
 *
 * v2 (17 Dec 2026): rewritten after Liz's feedback to position the page as
 * virtual care with direct access to Liz Suarez herself (members get her
 * direct phone number and can text her), with no team framing and no
 * come-to-the-clinic framing. Her website does not describe direct phone or
 * text access, so that claim rests on Liz's own feedback and needs her
 * confirmation.
 *
 * 18 Dec 2026: Draft A hero locked in as the only hero ("A personal practitioner, only a text away.").
 *
 * Membership prices on Liz's site ($4,500 to $10,500 a month) are deliberately
 * left off. Matthew decides whether to show them.
 */

export const conciergePath = "/concierge";
export const conciergePageTag = "page-concierge";
export const conciergeContentName = "concierge";

/** Same quiz the energy and treatment pages use. The page tag comes from the landing path. */
/** The CTAs on this page scroll to the contact form instead of opening a quiz. */
export const conciergeRequestHref = "#request-call";

export const conciergeCta = "Request a complimentary call";

/** Direct access is part of the concierge membership, per Liz's feedback. */
const emergencyNote = "Direct access isn't for emergencies. If you have a medical emergency, call 911.";

export const concierge = {
  metaTitle: "Virtual Concierge Care with Liz Suarez",
  metaDescription:
    "Virtual concierge care with Liz Suarez, from wherever you are. Members get her direct phone number. Start with a complimentary call.",
  eyebrow: "Holistic Health Concierge · Virtual care",
  title: "A personal practitioner, only a text away.",
  sub: "Members get Liz Suarez's direct phone number and can text her when they need her. Virtual concierge care, from wherever you are.",
  heroNote: `Get a complimentary call with ${followUpContactStart()} to make sure concierge care is the right fit for you.`,
  heroFacts: ["Direct access for members", "Text Liz when you need her", "Virtual care", "One on one with Liz"],

  pillars: [
    {
      title: "Direct access to Liz",
      body: "Members get Liz's direct phone number and can text her when they need her.",
    },
    {
      title: "Virtual care, wherever you are",
      body: "Meet Liz one on one by video, from home, work, or wherever you happen to be.",
    },
    {
      title: "A plan made for you",
      body: "Your plan is tailored to your health goals, lifestyle, and medical history.",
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
  includesNote: "What belongs in your plan is decided with Liz.",

  lizEyebrow: "Your practitioner",
  lizTitle: "Liz, directly. One person who knows your story.",
  lizBody:
    "From your first conversation, you work one on one with Liz Suarez, by video, from wherever you are. She takes the time to look at the whole picture, asks about your routine and history, and builds the plan with you. If you become a member, you get her direct phone number, so you can text her when you need her.",

  membershipEyebrow: "Membership",
  membershipTitle: "Membership means direct access to Liz.",
  membershipBody:
    "Members get Liz's direct phone number and can text her when they need her: a personal practitioner, only a text away. Membership is optional. If you prefer individual services without a membership, that's welcome too.",
  membershipLine: "Membership options are discussed with Liz on your call.",
  membershipNote: emergencyNote,

  stepsEyebrow: "Getting started",
  stepsTitle: "How it begins.",
  steps: [
    {
      title: "Request a complimentary call",
      body: "Leave your name, phone, and email in the form on this page. No quiz needed.",
    },
    {
      title: "Speak with Liz Suarez personally",
      body: "Liz calls you for a complimentary call to talk through your goals, make sure concierge care is the right fit for you, and walk you through your options and pricing. Her consultation is included when you move forward with care.",
    },
    {
      title: "Move forward at your own pace",
      body: "If you'd like to move ahead, Liz builds a plan around your history and labs, and walks you through your options, including membership with direct access to her.",
    },
  ],

  faqEyebrow: "Questions",
  faqTitle: "Before you reach out",
  faqs: [
    {
      question: "Is care virtual?",
      answer:
        "Yes. Your care with Liz is one on one and virtual, from wherever you are. Liz will talk through how the rest of your care works on your complimentary call.",
    },
    {
      question: "Will I have direct access to Liz?",
      answer: `Members get Liz Suarez's direct phone number and can text her when they need her. ${emergencyNote}`,
    },
    {
      question: "What does it cost?",
      answer:
        "Your first call with Liz is a complimentary call. On the call, she talks through your goals, walks you through clear treatment options and pricing, and explains that her consultation is included when you move forward with care. You decide whether you'd like to move forward after you speak with her.",
    },
    {
      question: "Do I have to join a membership?",
      answer:
        "No. Membership is completely optional, and individual services are available without a membership commitment. Membership options are discussed with Liz on your call.",
    },
    {
      question: "What happens after I request a complimentary call?",
      answer: `${followUpContactStart()} will call you for a complimentary call to make sure concierge care is the right fit for you. If you decide to move forward, she will walk you through your options and pricing, and her consultation is included when you move forward with care.`,
    },
    {
      question: "Do I need labs?",
      answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
    },
  ] satisfies Faq[],

  finalTitle: "Start with a complimentary call.",
  finalBody: `Leave your details below. ${followUpContactStart()} will call you for a complimentary call to get to know you and make sure concierge care is the right fit for you.`,
} as const;
