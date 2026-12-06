import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy placeholder.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 md:py-20">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-clay">Placeholder</p>
      <h1 className="mt-3 font-serif text-4xl tracking-[-0.02em] md:text-5xl">Privacy Policy</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        The practice&apos;s privacy policy will be published here before this site goes live. This page is a placeholder so the link in the footer has a home.
      </p>
      <p className="mt-4 leading-relaxed text-muted">
        Health answers from the consult check are sent only to the practice&apos;s care desk. They are not placed in the page address, and they are not sent to advertising platforms.
      </p>
      <p className="mt-8 text-sm leading-relaxed text-muted">{site.disclaimer}</p>
    </article>
  );
}
