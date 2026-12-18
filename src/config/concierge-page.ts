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
export const conciergeQuizHref = "/energy/quiz?angle=energy&audience=neutral&from=concierge";

export const conciergeCta = "Request an introductory call";

const consultCost = "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.";

/** Direct access is part of the concierge membership, per Liz's feedback. */
const emergencyNote = "Direct access isn't for emergencies. If you have a medical emergency, call 911.";

export const concierge = {
  metaTitle: "Virtual Concierge Care with Liz Suarez",
  metaDescription:
    "Virtual concierge care with Liz Suarez, from wherever you are. Members get her direct phone number. Start with an introductory call.",
  eyebrow: "Holistic Health Concierge · Virtual care",
  title: "A personal practitioner, only a text away.",
  sub: "Members get Liz Suarez's direct phone number and can text her when they need her. Virtual concierge care, from wherever you are.",
  heroNote: `Start with an introductory call. ${followUpContactStart()} will get to know you and see how she can help.`,
  consultCost,
  heroFacts: ["Direct access for members", "Text Liz when you need her", "Consult by video", "One on one with Liz"],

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
  includesNote: "What belongs in your plan is decided with Liz on your consult.",

  lizEyebrow: "Your practitioner",
  lizTitle: "Liz, directly. One person who knows your story.",
  lizBody:
    "From your first conversation, you work one on one with Liz Suarez, by video, from wherever you are. She takes the time to look at the whole picture, asks about your routine and history, and builds the plan with you. If you become a member, you get her direct phone number, so you can text her when you need her.",

  membershipEyebrow: "Membership",
  membershipTitle: "Membership means direct access to Liz.",
  membershipBody:
    "Members get Liz's direct phone number and can text her when they need her: a personal practitioner, only a text away. Membership is optional. If you prefer individual services without a membership, that's welcome too.",
  membershipLine: "Membership options are discussed on your consult.",
  membershipNote: emergencyNote,

  stepsEyebrow: "Getting started",
  stepsTitle: "How it begins.",
  steps: [
    {
      title: "Request an introductory call",
      body: "Answer a few plain questions about your routine, your history, and what you want to change. It takes about 2 minutes.",
    },
    {
      title: "Talk with Liz by video",
      body: `${followUpContactStart()} will contact you to set up your one-on-one video consult, from wherever you are. Plan on about an hour.`,
    },
    {
      title: "Decide on your plan together",
      body: "If you move ahead, Liz builds your plan around your history and labs, and walks you through your options, including membership with direct access to her.",
    },
  ],

  faqEyebrow: "Questions",
  faqTitle: "Before you reach out",
  faqs: [
    {
      question: "Is care virtual?",
      answer:
        "Yes. Your consult with Liz is one on one by video, from wherever you are. Liz will talk through how the rest of your care works on your consult.",
    },
    {
      question: "Will I have direct access to Liz?",
      answer: `Members get Liz Suarez's direct phone number and can text her when they need her. ${emergencyNote}`,
    },
    {
      question: "What does the consult cost?",
      answer: consultCost,
    },
    {
      question: "Do I have to join a membership?",
      answer:
        "No. Membership is completely optional, and individual services are available without a membership commitment. Membership options are discussed on your consult.",
    },
    {
      question: "What happens after I request an introductory call?",
      answer: `${followUpContactStart()} will contact you about your answers and your virtual consult.`,
    },
    {
      question: "Do I need labs?",
      answer: "Only if they make sense for you. If they're ordered, they're billed based on what's needed.",
    },
  ] satisfies Faq[],

  finalTitle: "Start with an introductory call.",
  finalBody: `Share a little about what you're looking for. ${followUpContactStart()} will contact you to set up your virtual consult, get to know you, and see how she can help.`,
} as const;
