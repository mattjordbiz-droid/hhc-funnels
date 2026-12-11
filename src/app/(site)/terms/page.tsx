import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Holistic Health Concierge website.",
  robots: { index: false, follow: false },
};

const sections: LegalSection[] = [
  {
    heading: "About this site",
    paragraphs: [
      "This site is run by Holistic Health Concierge in Boca Raton, Florida. It's for adults 18 and older.",
    ],
  },
  {
    heading: "Information only, not medical advice",
    paragraphs: [
      "What you read here is general information. It isn't medical advice, and it isn't a plan for you. Individual results vary. If this is an emergency, call 911.",
    ],
  },
  {
    heading: "The virtual consult",
    paragraphs: [
      "The virtual consult is a one-on-one video with Liz Suarez. Plan on about an hour. The consult is $150. Your $150 goes toward any treatment or bloodwork if you move ahead. Booking and payment happen in Jane, under Jane's terms.",
    ],
  },
  {
    heading: "In-person care",
    paragraphs: [
      "Treatment is in person in Boca Raton, best within about a three-hour drive. Labs are ordered only if they make sense, and they're billed based on what's needed.",
    ],
  },
  {
    heading: "Texts and emails",
    paragraphs: [
      "We send texts and emails only if you check the box. Message frequency varies. Message and data rates may apply. Reply STOP to opt out of texts.",
    ],
  },
  {
    heading: "Using the site",
    paragraphs: [
      "Give us accurate contact details, and don't misuse the site. Links to other sites, including Jane, go to pages we don't control.",
    ],
  },
  {
    heading: "Privacy",
    paragraphs: [
      <>
        Our{" "}
        <Link href="/privacy" className="font-medium text-sage underline-offset-4 hover:underline">
          Privacy Policy
        </Link>{" "}
        explains what this site collects and how opting out of ad tracking works.
      </>,
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms. When we do, we'll change the effective date at the top of this page. If you keep using the site after that, you accept the updated terms.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: ["Questions about these terms can go to:"],
    contact: true,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      intro="These terms cover your use of this website."
      sections={sections}
    />
  );
}
