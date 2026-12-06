"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { BookingEmbed } from "@/components/booking-embed";
import { FaqList } from "@/components/faq-list";
import { FunnelVideo } from "@/components/funnel-video";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { bookPath } from "@/lib/consult-payment";
import {
  quizBookCta,
  quizInClinicLine,
  quizLizIntro,
  quizPractitionerName,
  quizResultFacts,
  quizResultFaqs,
  quizResultSteps,
  quizTypeLine,
  quizWhyBook,
  type DirectQuiz,
  type QuizBadge,
} from "@/lib/direct-quiz";
import { testArms } from "@/lib/test-arms";

function storageKey(quiz: DirectQuiz) {
  return quiz.id === "energy-women" ? "yhhc.energy-direct-quiz" : `yhhc.direct-quiz.${quiz.id}`;
}

const bands: Record<QuizBadge, string> = {
  sun: "bg-gradient-to-br from-[#2F4554] via-[#3F5D73] to-[#8C6A4A]",
  moon: "bg-gradient-to-br from-[#141E2B] via-[#2A3A48] to-[#5C7064]",
  sprout: "bg-gradient-to-br from-[#243628] via-[#3F5D73] to-[#7F9486]",
};

function scrollToBooking(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("booking")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function BookLink({ className = "", href = "#booking" }: { className?: string; href?: string }) {
  const toCheckout = href !== "#booking";
  return (
    <Button asChild size="lg" className={className}>
      <a href={href} onClick={toCheckout ? undefined : scrollToBooking}>
        {quizBookCta}
      </a>
    </Button>
  );
}

function TypeBadge({ badge }: { badge: QuizBadge }) {
  return (
    <div
      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-cream/15 ring-1 ring-cream/30"
      aria-hidden="true"
    >
      {badge === "sun" ? <SunMark /> : badge === "moon" ? <MoonMark /> : <SproutMark />}
    </div>
  );
}

function SunMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-cream">
      <circle cx="32" cy="32" r="10" fill="currentColor" />
      {Array.from({ length: 8 }, (_, index) => (
        <line
          key={index}
          x1="32"
          y1="8"
          x2="32"
          y2="16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${index * 45} 32 32)`}
        />
      ))}
    </svg>
  );
}

function MoonMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-cream">
      <path
        d="M36 12a18 18 0 1 0 16 22 14 14 0 0 1-16-22Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="20" r="1.4" fill="currentColor" />
      <circle cx="16" cy="30" r="1" fill="currentColor" />
    </svg>
  );
}

function SproutMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-cream">
      <path d="M32 50 V28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M32 34c-8-1-14-8-14-16 8 0 14 6 14 16Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 30c8-1 14-8 14-16-8 0-14 6-14 16Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DirectQuizResult({ quiz }: { quiz: DirectQuiz }) {
  const [outcome, setOutcome] = useState<string | null | undefined>(undefined);
  const [firstName, setFirstName] = useState("");
  const [showSticky, setShowSticky] = useState(true);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(storageKey(quiz));
      const parsed = raw
        ? (JSON.parse(raw) as { outcome?: string; submitted?: boolean; contact?: { firstName?: string } })
        : null;
      const known = quiz.outcomes.some((item) => item.id === parsed?.outcome);
      if (parsed?.submitted && parsed.outcome && known) {
        setFirstName(typeof parsed.contact?.firstName === "string" ? parsed.contact.firstName : "");
        setOutcome(parsed.outcome);
        return;
      }
    } catch {
      /* session storage is optional */
    }
    setOutcome(null);
  }, [quiz]);

  useEffect(() => {
    if (!outcome) return;
    const booking = document.getElementById("booking");
    if (!booking) return;
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry?.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(booking);
    return () => observer.disconnect();
  }, [outcome]);

  if (outcome === undefined) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 py-10" aria-busy="true">
        <div className="h-44 rounded-card bg-sand" />
        <div className="mt-4 h-24 rounded-card bg-paper" />
      </div>
    );
  }

  if (!outcome) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 py-10">
        <h1 className="font-serif text-4xl leading-tight tracking-[-0.02em]">Your result isn't on this device yet</h1>
        <p className="mt-3 text-base leading-snug text-muted">
          Take the short check and we'll keep your type in this browser.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href={quiz.path}>Start the check</Link>
        </Button>
      </div>
    );
  }

  const type = quiz.outcomes.find((item) => item.id === outcome);
  if (!type) return null;
  const payHref = testArms.quizPayToBook
    ? bookPath({ angle: quiz.angle, audience: quiz.audience, arm: "quiz" })
    : "#booking";
  const faqs = quizResultFaqs().map((item) => ({ question: item.question, answer: item.answer }));

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-28 pt-6 md:pb-16">
      <section className={`overflow-hidden rounded-card shadow-[0_24px_60px_-36px_rgba(20,30,43,0.55)] ${bands[type.badge]}`}>
        <div className="flex flex-col gap-6 px-6 py-8 text-cream md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
          <div className="max-w-xl">
            <p className="text-sm leading-snug text-cream/80 md:text-base">{quizTypeLine(quiz.typeLead, firstName)}</p>
            <h1 className="mt-2 font-serif text-[2.4rem] leading-[1.02] tracking-[-0.03em] md:text-5xl">{type.name}</h1>
          </div>
          <TypeBadge badge={type.badge} />
        </div>
        <div className="flex flex-col gap-3 bg-paper px-6 py-5 text-ink md:flex-row md:items-center md:justify-between md:px-10">
          <BookLink className="w-full shrink-0 whitespace-nowrap md:w-auto" href={payHref} />
          <p className="text-sm leading-snug text-muted">{quizWhyBook}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em]">What this means for you</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {type.insights.map((insight) => (
            <li key={insight} className="rounded-card border border-line bg-paper px-4 py-4 text-base leading-snug">
              {insight}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em]">What your first step looks like</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {quizResultSteps.map((step, index) => (
            <li key={step.title} className="rounded-card border border-line bg-paper p-4">
              <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-serif text-2xl leading-tight">{step.title}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-base leading-snug text-muted">{quizInClinicLine}</p>
        {quizResultFacts.showConsultLength ? (
          <p className="mt-2 text-base leading-snug text-muted">{quizResultFacts.consultLength}</p>
        ) : null}
        <div className="mt-5">
          <BookLink className="w-full sm:w-auto" href={payHref} />
        </div>
      </section>

      <section className="mt-10 overflow-hidden rounded-card border border-line bg-paper">
        <div className="grid items-center gap-5 p-5 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-8 md:p-8">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">Who you'll meet</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight">{quizPractitionerName}</h2>
            <p className="mt-3 text-base leading-snug text-muted">{quizLizIntro()}</p>
          </div>
          <div className="mx-auto w-full max-w-[16rem]">
            <FunnelVideo
              slug={
                quiz.angle === "weight-loss"
                  ? quiz.audience === "men"
                    ? "weightloss-men-hero"
                    : "weightloss-women-hero"
                  : quiz.audience === "men"
                    ? "energy-men-hero"
                    : "energy-women-hero"
              }
              label={quizPractitionerName}
              lazy
            />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em]">Questions</h2>
        <FaqList faqs={faqs} />
      </section>

      <section id="booking" className="mt-10 scroll-mt-6">
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em]">{quizBookCta}</h2>
        <p className="mt-3 text-base leading-snug text-muted">
          Choose a time. You'll meet Liz by video. {quizInClinicLine}
        </p>
        <div className="mt-4">
          <BookingEmbed />
        </div>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-muted">{site.disclaimer}</p>

      {showSticky ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pt-3 backdrop-blur-md md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a
            href={payHref}
            onClick={payHref === "#booking" ? scrollToBooking : undefined}
            className="flex min-h-12 w-full items-center justify-center rounded-button bg-button px-4 text-center text-[0.95rem] font-medium text-white"
          >
            {quizBookCta}
          </a>
        </div>
      ) : null}
    </article>
  );
}
