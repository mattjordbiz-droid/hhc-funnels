"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaqList } from "@/components/faq-list";
import { FunnelVideo } from "@/components/funnel-video";
import { proofVideoSlug } from "@/lib/funnel-videos";
import { SnapCarousel } from "@/components/snap-carousel";
import { StickyCta } from "@/components/sticky-cta";
import { Button } from "@/components/ui/button";
import { theme, type BrandPhoto } from "@/config/theme";
import type { Faq } from "@/lib/content";
import { JaneBookLink } from "@/components/jane-book-link";
import { MetaViewContent } from "@/components/meta-view-content";
import { WhyThisWorks } from "@/components/why-this-works";
import { idealBookCta, idealQuizCta } from "@/lib/ideal-cta";
import { trackConsultClick } from "@/lib/marketing";

const shell = "mx-auto w-full max-w-[70rem] px-5 sm:px-8";
const sectionY = "py-8 lg:py-16";

const offer = [
  "Plan on about an hour, one on one with Liz",
  "A full review of your history and past labs",
  "A clear recommendation on next steps and testing",
  "$150. Your $150 goes toward any treatment or bloodwork if you move ahead.",
];

const faqs: Faq[] = [
  {
    question: "Is the consult virtual?",
    answer: "Yes. You meet Liz Suarez one on one by video, from wherever you are.",
  },
  {
    question: "What does it cost?",
    answer:
      "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.",
  },
  {
    question: "Do I need labs first?",
    answer:
      "No. Bring any labs you already have. Liz orders new ones only when they make sense for you.",
  },
  {
    question: "Is care virtual?",
    answer:
      "Yes. Your consult with Liz is one on one by video, from wherever you are. Liz will talk through how the rest of your care works on your consult.",
  },
  {
    question: "What happens after the consult?",
    answer:
      "Liz gives you a clear recommendation on next steps and testing. If you move ahead, she builds one personalized, monitored plan. If it isn't a fit, she says so on the call.",
  },
];

export type IdealPage = {
  quizHref: string;
  eyebrow: string;
  title: string;
  sub: string;
  familiar: readonly string[];
  navyBody: string;
  dayOne: readonly string[];
  forYou: readonly string[];
  notFor: readonly string[];
  finalTitle: string;
  stepThreePhoto: BrandPhoto;
  heroSlug: string;
  audience: "women" | "men";
};

function idealFunnelName(quizHref: string) {
  const params = new URLSearchParams(quizHref.split("?")[1] ?? "");
  return `ideal-${params.get("angle") ?? "unknown"}-${params.get("audience") ?? "unknown"}`;
}

function Check({ className = "text-sage" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.15" />
      <path
        d="M5.5 10.2 8.4 13l6.1-6.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SoftMark() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true">
      <path
        d="M6 6.2 14 14M14 6.2 6 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IdealFunnel({ page }: { page: IdealPage }) {
  const portrait = theme.photos.waitingRoom;
  const steps = [
    {
      title: "Take the 2-minute check.",
      body: "A few plain questions, one screen at a time.",
      photo: theme.photos.stepTablet,
    },
    {
      title: "One-on-one with Liz, by video.",
      body: "She goes through your history, what you've tried, and any past labs.",
      photo: theme.photos.stepConsult,
    },
    {
      title: "Get your plan.",
      body: "Comprehensive bloodwork read against optimized ranges, then one personalized, monitored plan.",
      photo: page.stepThreePhoto,
    },
  ];

  const FitLink = ({
    children = idealQuizCta,
    inverse = false,
    onTrack,
  }: {
    children?: ReactNode;
    inverse?: boolean;
    onTrack?: () => void;
  }) => (
    <Button asChild size="lg" variant={inverse ? "inverse" : "default"} className="w-full sm:w-fit">
      <Link href={page.quizHref} onClick={onTrack}>
        {children}
      </Link>
    </Button>
  );

  return (
    <>
      <MetaViewContent contentName={idealFunnelName(page.quizHref)} />
      <article className="pb-24 md:pb-0">
        <section id="hero" className="overflow-hidden bg-surface">
          <div className={`${shell} pb-8 pt-5 lg:pb-16 lg:pt-12`}>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage md:text-[0.72rem]">
              {page.eyebrow}
            </p>
            <div className="mt-3 grid items-center gap-4 md:mt-4 md:grid-cols-2 md:gap-x-10 md:gap-y-5">
              <div className="md:col-start-1 md:row-start-1">
                <h1 className="max-w-[14em] font-serif text-[2.15rem] leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.5rem]">
                  {page.title}
                </h1>
                <p className="mt-3 max-w-xl text-base leading-snug text-muted lg:text-lg">{page.sub}</p>
              </div>
              <div className="md:col-start-2 md:row-span-2 md:row-start-1">
                <FunnelVideo slug={page.heroSlug} label="Liz" />
              </div>
              <div id="hero-cta" className="text-center md:col-start-1 md:row-start-2">
                <FitLink />
                <ul className="mt-4 flex flex-col items-center gap-2 text-sm text-ink sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4 sm:gap-y-2">
                  {["Led by Liz Suarez", "Physician-overseen care", "One-on-one by video"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <h2 className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
              Sound familiar?
            </h2>
            <ul className="mt-4 grid gap-2 md:grid-cols-2 lg:mt-5">
              {page.familiar.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-base leading-snug"
                >
                  <Check className="mt-0.5 text-sage-mid" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base text-ink lg:text-lg">If two or more of these are you, keep reading.</p>
            <div className="mt-5">
              <FitLink />
            </div>
          </div>
        </section>

        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">
                What your doctor calls normal isn't optimal. You still feel stuck.
              </h2>
              <p className="mt-3 text-base leading-snug text-cream/85 lg:mt-4 lg:text-lg">{page.navyBody}</p>
              <div className="mt-5">
                <FitLink inverse />
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <h2 className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
              How it works
            </h2>
            <SnapCarousel label="How it works" className="mt-4 lg:mt-5" gridClassName="md:grid-cols-3 md:gap-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={step.photo.src}
                      alt={step.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 22rem, 85vw"
                      className="object-cover"
                      style={{ objectPosition: step.photo.objectPosition }}
                      loading="eager"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-snug text-muted">{step.body}</p>
                  </div>
                </div>
              ))}
            </SnapCarousel>
            <div className="mx-auto mt-6 w-full max-w-[26.25rem] rounded-card border border-line bg-paper p-3 md:mt-8 md:p-4">
              <FunnelVideo slug={proofVideoSlug} label="Liz on a quick appointment" lazy />
            </div>
            <div className="mt-5">
              <FitLink />
            </div>
          </div>
        </section>

        <WhyThisWorks className="bg-surface-alt" />
        <section id="meet-liz" className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <h2 className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Meet Liz</h2>
            <div className="mt-4 overflow-hidden rounded-media border border-line bg-paper lg:mt-5">
              <div className="grid grid-cols-[7.75rem_minmax(0,1fr)] items-stretch md:grid-cols-2">
                <div className="relative min-h-36 md:aspect-[3/4] md:min-h-0">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    sizes="(min-width: 1024px) 32rem, 8rem"
                    className="object-cover"
                    style={{ objectPosition: "center 12%" }}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-center p-3.5 lg:p-8">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Practitioner</p>
                  <h3 className="mt-1 font-serif text-3xl leading-tight lg:text-4xl">
                    Liz Suarez
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-muted lg:mt-3 lg:text-base">
                    Liz focuses on root-cause, personalized wellness under physician oversight. Every plan is built and
                    monitored by her personally.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <FitLink />
            </div>
          </div>
        </section>

        {page.audience === "men" ? (
        <section className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <h2 className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
              Notes from people in care
            </h2>
            <SnapCarousel label="Sample stories" className="mt-4 lg:mt-5" gridClassName="md:grid-cols-3 md:gap-4">
              {["The week it stopped", "The 3pm craving", "Feeling like herself"].map((label) => (
                <article
                  key={label}
                  className="flex h-full flex-col rounded-card border border-dashed border-sage/30 bg-paper p-4 lg:p-5"
                >
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage">
                    Sample: real client stories go here
                  </p>
                  <p className="mt-2 font-serif text-2xl">{label}</p>
                  <p className="mt-3 text-sm text-muted">Name, age, and a short quote. Coming soon.</p>
                  <p className="mt-auto pt-4 text-xs text-muted">Individual experiences vary</p>
                </article>
              ))}
            </SnapCarousel>
            <div className="mt-6 rounded-card border border-line bg-surface-alt p-4 lg:p-5">
              <h3 className="font-serif text-2xl">What people tell Liz on day one</h3>
              <ul className="mt-3 grid gap-2 lg:grid-cols-3">
                {page.dayOne.map((quote) => (
                  <li key={quote} className="rounded-card bg-paper px-4 py-3 text-base leading-snug text-ink">
                    &ldquo;{quote}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5">
              <FitLink />
            </div>
          </div>
        </section>
        ) : null}

        <section className={page.audience === "women" ? "bg-surface" : "border-y border-rule/80 bg-surface-alt"}>
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl rounded-card border border-line bg-paper p-5 lg:p-8">
              <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
                What you get on your consult
              </h2>
              <ul className="mt-4 space-y-2">
                {offer.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-snug">
                    <Check className="mt-0.5 text-sage-mid" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-base text-ink">Not a fit? Liz will tell you on the call.</p>
              <div className="mt-5">
                <FitLink />
              </div>
            </div>
          </div>
        </section>

        <section id="who-its-for" className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <h2 className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
              Is this right for you?
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-snug text-muted lg:text-lg">
              Liz works with a small number of people at a time, so she's upfront about who she can help.
            </p>
            <div className="mt-4 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:mt-5">
              <div className="rounded-card border-2 border-sage-mid bg-paper p-5 lg:p-6">
                <h3 className="font-serif text-2xl">This is for you if...</h3>
                <ul className="mt-4 space-y-3">
                  {page.forYou.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base leading-snug">
                      <Check className="mt-0.5 text-sage-mid" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-card border border-line bg-surface-alt p-5 lg:p-6">
                <h3 className="font-serif text-2xl">It's probably not for you if...</h3>
                <ul className="mt-4 space-y-3">
                  {page.notFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base leading-snug text-ink">
                      <SoftMark />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-snug text-muted">
              Not sure? That's what the consult is for. Liz will tell you honestly if it's a fit.
            </p>
            <div className="mt-4 flex justify-center">
              <FitLink />
            </div>
          </div>
        </section>

        <section className="border-t border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Questions</h2>
              <FaqList faqs={faqs} />
              <div className="mt-5">
                <FitLink />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">{page.finalTitle}</h2>
              <div className="mt-5">
                <JaneBookLink
                  funnel={idealFunnelName(page.quizHref)}
                  variant="inverse"
                  className="w-full sm:w-fit"
                  onTrack={trackConsultClick}
                >
                  {idealBookCta}
                </JaneBookLink>
              </div>
            </div>
          </div>
        </section>
      </article>
      <StickyCta href={page.quizHref} label={idealQuizCta} />
    </>
  );
}
