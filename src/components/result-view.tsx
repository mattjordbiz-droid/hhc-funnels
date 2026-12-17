"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { JaneBookingBlock } from "@/components/jane-book-link";
import { WhyThisWorks } from "@/components/why-this-works";
import { Button } from "@/components/ui/button";
import { followUpResultLine } from "@/config/follow-up";
import { site } from "@/config/site";
import type { QuizConfig } from "@/lib/content";
import { buildSummary, travelChoice } from "@/lib/quiz";
import { loadAngle, loadDraft, loadVariant, type QuizDraft } from "@/lib/storage";

export function ResultView({ quiz }: { quiz: QuizConfig }) {
  const [draft, setDraft] = useState<QuizDraft | null | undefined>(undefined);

  useEffect(() => {
    const frame = window.setTimeout(() => setDraft(loadDraft(quiz.id)), 0);
    return () => window.clearTimeout(frame);
  }, [quiz.id]);

  if (draft === undefined) {
    return (
      <div className="mx-auto min-h-[70vh] w-full max-w-2xl px-5 py-16 sm:px-8" aria-busy="true">
        <div className="h-4 w-28 rounded bg-sand" />
        <div className="mt-6 h-16 w-4/5 rounded-xl bg-sand" />
        <div className="mt-8 h-40 rounded-[1.5rem] bg-paper" />
      </div>
    );
  }

  if (!draft?.submitted) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 md:py-24">
        <h1 className="font-serif text-4xl leading-tight tracking-[-0.02em] md:text-5xl">
          Your check isn&apos;t on this device yet
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          The summary stays in this browser. Take the 2-minute check and we&apos;ll pick it up here.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href={quiz.quizPath}>{site.cta}</Link>
        </Button>
      </div>
    );
  }

  const summary = buildSummary(quiz, draft.answers, draft.contact.firstName);
  const travel = travelChoice(draft.answers);
  const unfit = travel === "no";

  return (
    <article className="relative mx-auto w-full max-w-2xl px-5 py-12 sm:px-8 md:py-20">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-sage">Your check</p>
      <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] md:text-6xl">
        {unfit ? "We may not be the right fit" : "Yes, a consult makes sense for you."}
      </h1>

      {summary ? (
        <div className="mt-8 rounded-[1.5rem] border border-line border-l-[3px] border-l-clay bg-paper px-6 py-7 sm:px-8">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">What you told us</p>
          <p data-testid="result-summary" className="mt-4 font-serif text-[1.65rem] leading-snug">
            {summary}
          </p>
        </div>
      ) : (
        <p role="alert" className="mt-8 text-muted">
          We couldn&apos;t read every answer on this device.{" "}
          <Link href={quiz.quizPath} className="font-medium text-sage underline-offset-4 hover:underline">
            Take the check again
          </Link>
        </p>
      )}

      <WhyThisWorks embedded className="mt-10" />

      <section className="mt-10">
        <h2 className="font-serif text-3xl">What happens in the consult</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Liz will look deeper than a quick appointment. The visit is one on one with her, by video. Plan on about an hour. She&apos;ll talk through your routine, your history, what you&apos;ve tried, and what you want back. Labs only if they make sense, billed based on what&apos;s needed. Then a physician-overseen plan. In-clinic care is in {site.city}.
        </p>
      </section>

      {unfit ? (
        <section data-testid="result-travel-no" className="mt-10 rounded-[1.5rem] border border-sage/20 bg-mist px-6 py-7 sm:px-8">
          <h2 className="font-serif text-3xl text-sage-deep">Treatment is in person in Boca Raton</h2>
          <p className="mt-4 leading-relaxed text-muted">
            You let us know that traveling to Boca Raton isn&apos;t realistic. Because treatment happens in person there, we may not be the right fit, and we&apos;d rather say that plainly than book a consult that can&apos;t go anywhere.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            If a trip to Boca becomes possible, you&apos;re welcome to come back and take this check again.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href={quiz.landingPath}>Back to the main page</Link>
          </Button>
        </section>
      ) : (
        <>
          {travel === "maybe" ? (
            <p className="mt-8 leading-relaxed text-muted">
              You said you might be able to get to Boca Raton. Treatment visits are in person there, so it&apos;s worth picturing the drive before you book.
            </p>
          ) : null}
          <section data-testid="result-follow-up" className="mt-10">
            <h2 className="font-serif text-3xl">What happens next</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{followUpResultLine()}</p>
          </section>
          <section data-testid="result-price" className="mt-10 rounded-card bg-sage-deep px-6 py-7 text-cream sm:px-8">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cream/70">Virtual consult</p>
            <p className="mt-3 font-serif text-5xl">{site.consult.price}</p>
            <p className="mt-3 text-cream/85">Plan on about an hour. One on one, by video.</p>
            <p className="mt-2 text-cream/85">{site.consult.credit}</p>
          </section>
          <section className="mt-10">
            <JaneBookingBlock
              funnel={quiz.id}
              contentName={`${loadAngle(quiz.id) ?? quiz.id}-${loadVariant(quiz.id)}`}
            />
          </section>
        </>
      )}

      <p className="mt-10">
        <Link href={quiz.quizPath} className="text-sm font-medium text-sage underline-offset-4 hover:underline">
          Change an answer
        </Link>
      </p>
    </article>
  );
}
