import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaqList } from "@/components/faq-list";
import { MetaViewContent } from "@/components/meta-view-content";
import { StickyCta } from "@/components/sticky-cta";
import { Button } from "@/components/ui/button";
import { liz, site } from "@/config/site";
import { theme } from "@/config/theme";
import {
  treatmentCta,
  treatmentQuizHref,
  treatmentSteps,
  type TreatmentPage,
} from "@/config/treatment-pages";
import { followUpResultLine } from "@/config/follow-up";

/**
 * Google Search treatment landing page. Same design system as the funnel
 * landing pages, without the hero video, so it stays light on mobile.
 * Draft: PENDING LIZ'S APPROVAL because it names treatments.
 */

const shell = "mx-auto w-full max-w-[70rem] px-5 sm:px-8";
const sectionY = "py-8 lg:py-16";

function Eyebrow({ index, children, light = false }: { index?: string; children: ReactNode; light?: boolean }) {
  return (
    <p
      className={
        light
          ? "text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-clay-light md:text-[0.72rem]"
          : "text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage md:text-[0.72rem]"
      }
    >
      {index ? <span className="mr-2 tabular-nums">{index}</span> : null}
      {children}
    </p>
  );
}

function Cta({ href, inverse = false, className, testId }: { href: string; inverse?: boolean; className?: string; testId?: string }) {
  return (
    <Button asChild size="lg" variant={inverse ? "inverse" : "default"} className={className}>
      <Link href={href} data-testid={testId}>
        {treatmentCta}
      </Link>
    </Button>
  );
}

export function TreatmentLanding({ page }: { page: TreatmentPage }) {
  const href = treatmentQuizHref(page);
  const portrait = theme.photos.waitingRoom;

  return (
    <>
      <MetaViewContent contentName={page.contentName} />
      <article data-treatment={page.slug} data-page-tag={page.pageTag}>
        <section id="hero" className="overflow-hidden bg-surface">
          <div className={`${shell} pb-8 pt-5 lg:pb-16 lg:pt-12`}>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            {page.notice ? (
              <p className="mt-2 inline-flex rounded-button bg-clay-soft px-3 py-1 text-sm font-medium text-clay-deep md:mt-3">
                {page.notice}
              </p>
            ) : null}
            <h1 className="mt-3 max-w-[16em] font-serif text-[2.15rem] leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.5rem]">
              {page.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-snug text-muted lg:text-lg">{page.sub}</p>
            <div id="hero-cta" className="mt-5">
              <Cta href={href} className="w-full sm:w-fit" testId="treatment-hero-cta" />
              <p className="mt-2 text-sm text-muted">{page.ctaNote}</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm text-ink" aria-label="At a glance">
              {["Physician-overseen care", "One on one with Liz", "Consult by video", "Clinic in Boca Raton"].map((item) => (
                <li key={item} className="rounded-button border border-line bg-paper px-3 py-1">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow index="01">What we offer</Eyebrow>
            <h2 className="mt-2 max-w-3xl font-serif text-3xl leading-[1.1] tracking-[-0.02em] lg:text-4xl">{page.offersTitle}</h2>
            <ul className="mt-4 grid gap-2 md:grid-cols-3 lg:mt-5 lg:gap-3">
              {page.offers.map((offer) => (
                <li key={offer.title} className="rounded-card border border-line bg-paper p-4 lg:p-5">
                  <h3 className="font-serif text-xl lg:text-2xl">{offer.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-muted lg:text-base">{offer.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <Eyebrow index="02" light>
                Our approach
              </Eyebrow>
              <h2 className="mt-2 font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">{page.approachTitle}</h2>
              <div className="mt-3 space-y-2 text-base leading-snug text-cream/85 lg:space-y-3 lg:text-lg">
                {page.approach.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow index="03">Why we&apos;re different</Eyebrow>
            <h2 className="mt-2 max-w-3xl font-serif text-3xl leading-[1.1] tracking-[-0.02em] lg:text-4xl">{page.whyTitle}</h2>
            <ol className="mt-4 grid gap-2 md:grid-cols-2 lg:mt-5 lg:gap-3">
              {page.why.map((point, index) => (
                <li key={point.title} className="rounded-card border border-line bg-paper p-4 lg:p-5">
                  <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl lg:text-2xl">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-muted lg:text-base">{point.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how-it-works" className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow index="04">How it works</Eyebrow>
            <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Three steps. Then a plan.</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              {treatmentSteps.map((step, index) => (
                <li key={step.title} className="rounded-card border border-line bg-paper p-4 lg:p-5">
                  <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl lg:text-2xl">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-muted lg:text-base">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base leading-snug text-muted">{followUpResultLine()}</p>
            <div className="mt-5 rounded-card bg-sage-deep px-6 py-6 text-cream sm:px-8">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cream/70">Virtual consult</p>
              <p className="mt-2 font-serif text-4xl">{site.consult.price}</p>
              <p className="mt-2 text-cream/85">Plan on about an hour. One on one, by video.</p>
              <p className="mt-1 text-cream/85">{site.consult.credit}</p>
            </div>
            <Cta href={href} className="mt-5 w-full sm:w-fit" />
          </div>
        </section>

        <section className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow index="05">Who you&apos;ll be with</Eyebrow>
            <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Meet {liz.name}</h2>
            <div className="mt-4 overflow-hidden rounded-media border border-line bg-paper">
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
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">{liz.role}</p>
                  <h3 className="mt-1 font-serif text-3xl lg:text-4xl">{liz.name}</h3>
                  <p className="mt-2 text-sm leading-snug text-muted lg:text-base">{liz.bio}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-rule/80 bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <Eyebrow index="06">Questions</Eyebrow>
              <h2 className="mt-2 font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Before you book</h2>
              <FaqList faqs={page.faqs} />
            </div>
          </div>
        </section>

        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">{page.finalTitle}</h2>
              <p className="mt-3 max-w-xl text-base leading-snug text-cream/85 lg:text-lg">{page.finalBody}</p>
              <Cta href={href} inverse className="mt-5 w-full sm:w-fit" />
            </div>
          </div>
        </section>
      </article>
      <StickyCta href={href} label={treatmentCta} />
    </>
  );
}
