import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { absoluteUrl, noindexRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: { absolute: "Holistic Health Concierge" },
  description:
    "Physician-overseen care for energy and weight. Start with a virtual consult. Treatment is in person in Boca Raton, Florida.",
  robots: noindexRobots,
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return (
    <article>
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-20">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-sage">
          Physician-overseen care · Boca Raton, Florida
        </p>
        <h1 className="mt-5 max-w-[12em] font-serif text-[2.7rem] leading-[1.04] tracking-[-0.02em] sm:text-6xl md:text-7xl">
          Care that starts with the whole picture.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          {site.name} is for busy adults who are done with quick visits and generic plans. The first step is a one-on-one virtual consult. Treatment is in person in {site.city}.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-2">
        <Link
          href="/energy"
          className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-7 transition-colors hover:border-sage md:p-10"
        >
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">Energy</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] md:text-4xl">
            You shouldn&apos;t be crashing at 3pm every day.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Coffee just to get through the day, mornings that still start tired, and a stack of plans that didn&apos;t hold.
          </p>
          <span className="mt-8 inline-flex items-center self-center font-medium text-sage">
            Continue
            <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </Link>
        <Link
          href="/weight-loss"
          className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-7 transition-colors hover:border-sage md:p-10"
        >
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
            Weight · Ages 18+
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] md:text-4xl">
            You&apos;ve done the diets. And you&apos;re still stuck.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Keto, counting, the apps. Sometimes there&apos;s more going on, and a generic plan was never going to be enough.
          </p>
          <span className="mt-8 inline-flex items-center self-center font-medium text-sage">
            Continue
            <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </Link>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 rounded-[1.75rem] bg-sage px-6 py-10 text-cream md:grid-cols-[1.2fr_0.8fr] md:px-12 md:py-14">
          <div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">The first appointment is a conversation.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-cream/85">
              Plan on about an hour, one on one with Liz, by video. Routine, history, what you&apos;ve tried, and what you want back. Then a physician-overseen plan. Labs only if they make sense.
            </p>
          </div>
          <div>
            <p className="font-serif text-5xl">{site.consult.price}</p>
            <p className="mt-3 text-cream/85">{site.consult.length} Virtual.</p>
            <p className="mt-2 text-cream/85">{site.consult.credit}</p>
          </div>
        </div>
      </section>
    </article>
  );
}
