import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Holistic Health Concierge handles information on this website.",
  robots: { index: false, follow: false },
};

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "Holistic Health Concierge is in Boca Raton, Florida. Liz Suarez is the practitioner. This policy covers this website only. It doesn't cover the consult, and it doesn't cover Jane.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: ["Here's what the site can collect when you use it."],
    bullets: [
      "Form fields: first name, email, mobile number, and whether you opt in to texts and emails.",
      "Quiz answers. Your quiz answers are sent with your request and stored with your lead, so Liz Suarez can review them before she contacts you. They are not sent to Meta or Google. For some quizzes, a general result-type label is kept with your contact details.",
      "Ad and link details, including UTMs, Meta or Google click IDs, and the landing page you opened.",
      "Cookies, described in the next section.",
    ],
    after: [
      "Unless you opt out, Meta also receives your IP address and device details, its cookie IDs, and hashed email, hashed phone, and hashed first name.",
      "Please don't type health details into the forms.",
    ],
  },
  {
    heading: "Why we collect it",
    paragraphs: ["We use this information for a few practical reasons."],
    bullets: [
      "Replying to you and helping you book.",
      "Sending texts and emails, if you opted in.",
      "Seeing which ads bring requests.",
      "Ad audiences and measurement, unless you opt out.",
      "Keeping the site secure.",
    ],
  },
  {
    heading: "Cookies and your choice",
    paragraphs: [
      "Meta tracking is on by default. The pixel sends page view, funnel page view, request sent, and booking-link click events. Our server sends the request and booking events too.",
      "Privacy choices in the footer lets you opt out of Meta tracking, or opt back in. Opting out stops the pixel in your browser and stops our server from sending events to Meta. It also clears Meta's cookies and our ad-details cookie on this device.",
      "The choice cookie, yhhc_consent, lasts 180 days. Declined means you opted out. No cookie means tracking stays on. While tracking is on, the ad-details cookie lasts up to 90 days.",
      "Global Privacy Control counts as an opt-out, and it wins over an accepted cookie.",
    ],
  },
  {
    heading: "Who we share it with",
    paragraphs: ["We share information with the services that run this site."],
    bullets: [
      "GoHighLevel, our contact and follow-up system.",
      "Meta, unless you opt out.",
      "Jane App. Its own page handles booking and payment, under its own policy.",
      "Vercel, which hosts the site.",
    ],
    after: ["We also share information if the law requires it."],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Information stored in your browser clears when you close the tab. We keep contact details for as long as we need them to follow up, run the practice, and meet our legal duties.",
    ],
  },
  {
    heading: "Your privacy rights",
    paragraphs: [
      "You can ask to access, correct, or delete the personal information we have about you. You can opt out of the sale or sharing of personal information, and of targeted advertising, from Privacy choices in the footer. We won't treat you worse for using these rights.",
      "Send a request to the contact email below.",
    ],
  },
  {
    heading: "Who the site is for",
    paragraphs: ["This site is for adults 18 and older."],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy. When we do, we'll change the effective date at the top of this page.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: ["Questions about this policy can go to:"],
    contact: true,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what this website collects, why we collect it, and the choices you have."
      sections={sections}
    />
  );
}
