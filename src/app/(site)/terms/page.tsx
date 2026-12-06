import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms placeholder.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 md:py-20">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-clay">Placeholder</p>
      <h1 className="mt-3 font-serif text-4xl tracking-[-0.02em] md:text-5xl">Terms</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        Terms for using this site will be published here before it goes live. This page is a placeholder so the footer link has a home.
      </p>
      <p className="mt-8 text-sm leading-relaxed text-muted">{site.disclaimer}</p>
    </article>
  );
}
