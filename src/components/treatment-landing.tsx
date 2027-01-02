import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactRequestForm } from "@/components/contact-request-form";
import { OptionsModal } from "@/components/options-modal";
import { MetaViewContent } from "@/components/meta-view-content";
import { StickyCta } from "@/components/sticky-cta";
import { Button } from "@/components/ui/button";
import { liz } from "@/config/site";
import { theme, type BrandPhoto } from "@/config/theme";
import {
  treatmentCta,
  treatmentHeroNote,
  treatmentSteps,
  treatmentStepsEyebrow,
  treatmentStepsTitle,
  type TreatmentPage,
} from "@/config/treatment-pages";
import type { AdsTreatmentPage } from "@/config/ads-treatment-paths";

/**
 * Google Search treatment landing page. Same editorial design as /concierge
 * (Black Label inspired), using the HHC brand palette and type. No video, one
 * priority image, native <details> FAQ, so it stays light on mobile.
 * Draft: PENDING LIZ'S APPROVAL because it names treatments.
 */

const requestHref = "#request-call";

const shell = "mx-auto w-full max-w-[74rem] px-5 sm:px-8";
const sectionY = "py-12 lg:py-24";

// Liz at her laptop, from the studio shoot. Same hero photo as /concierge.
const heroPhoto: BrandPhoto = {
  src: "/photos/liz-laptop.webp",
  alt: "Liz Suarez working on a laptop",
  width: 1024,
  height: 1280,
  objectPosition: "center 20%",
};

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-[0.68rem] font-semibold uppercase tracking-[0.24em] md:text-[0.72rem] ${
        light ? "text-clay-light" : "text-sage"
      }`}
    >
      {children}
    </p>
  );
}

function Cta({
  inverse = false,
  className,
  testId,
}: {
  inverse?: boolean;
  className?: string;
  testId?: string;
}) {
  return (
    <Button asChild size="lg" variant={inverse ? "inverse" : "default"} className={`mx-0 ${className ?? ""}`}>
      <a href={requestHref} data-testid={testId}>
        {treatmentCta}
      </a>
    </Button>
  );
}

export function TreatmentLanding({ page }: { page: TreatmentPage | AdsTreatmentPage }) {

  return (
    <>
      <MetaViewContent contentName={page.contentName} />
      <article data-treatment={page.slug} data-page-tag={page.pageTag}>
        {/* Hero */}
        <section id="hero" className="border-b border-rule/80 bg-surface">
          <div className={`${shell} grid items-center gap-8 pb-12 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20`}>
            <div>
              <Eyebrow>{page.eyebrow}</Eyebrow>
              {page.notice ? (
                <p className="mt-3 inline-flex rounded-button bg-clay-soft px-3 py-1 text-sm font-medium text-clay-deep">
                  {page.notice}
                </p>
              ) : null}
              <h1 className="mt-4 max-w-[13em] font-serif text-[2.6rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-6xl lg:text-[4.5rem]">
                {page.title}
              </h1>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug text-muted lg:text-2xl">{page.sub}</p>
              {page.trustNote && page.slug === "peptide-therapy" ? (
                <div className="mt-5 max-w-xl border-l-4 border-sage bg-clay-soft px-4 py-3" data-testid="compounded-trust-note">
                  <p className="text-base font-medium leading-snug text-ink">{page.trustNote}</p>
                </div>
              ) : null}
              <div id="hero-cta" className="mt-7">
                <Cta className="w-full sm:w-fit" testId="treatment-hero-cta" />
                <p className="mt-3 max-w-md text-sm leading-snug text-muted">{treatmentHeroNote}</p>
              </div>
              <ul
                className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-rule/80 pt-4 text-xs uppercase tracking-[0.14em] text-muted"
                aria-label="At a glance"
              >
                {page.heroFacts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-media">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-cover"
                style={{ objectPosition: heroPhoto.objectPosition }}
              />
            </div>
          </div>
        </section>

        {/* Why Liz */}
        <section className="bg-sage-deep text-cream">
          <div className={`${shell} py-10 lg:py-16`}>
            <h2 className="max-w-[22em] font-serif text-3xl leading-tight lg:text-4xl">{page.whyTitle}</h2>
            <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              {page.why.map((point) => (
                <li key={point.title} className="border-t border-cream/20 pt-4">
                  <h3 className="font-serif text-2xl leading-tight">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/80">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Offers */}
        <section id="options" className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow>{page.offersEyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-[16em] font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">
              {page.offersTitle}
            </h2>
            <ul className={`mt-8 grid gap-x-12 ${page.offers.length > 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-3"} lg:mt-12`}>
              {page.offers.map((offer, index) => (
                <li key={offer.title} className="border-t border-rule/80 py-5 lg:py-6">
                  <span className="font-serif text-xl tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{offer.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted lg:text-base">{offer.body}</p>
                </li>
              ))}
            </ul>
            {page.trustNote && page.slug !== "peptide-therapy" ? (
              <div className="mt-6 border-l-4 border-sage bg-clay-soft px-4 py-3" data-testid="compounded-trust-note">
                <p className="text-base font-medium leading-snug text-ink">{page.trustNote}</p>
              </div>
            ) : null}
            {page.optionsMenu ? (
              <div className="mt-8 lg:mt-10">
                <OptionsModal {...page.optionsMenu} />
              </div>
            ) : null}
          </div>
        </section>

        {/* Related care link, for example hormone health to peptide therapy */}
        {page.related ? (
          <section id="related" className="border-t border-rule/80 bg-surface">
            <div className={`${shell} py-10 lg:py-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
              <div>
                <Eyebrow>{page.related.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">{page.related.title}</h2>
              </div>
              <div className="self-end">
                <p className="text-base leading-relaxed text-muted lg:text-lg">{page.related.body}</p>
                <Link
                  href={page.related.href}
                  data-testid="treatment-related-link"
                  className="mt-4 inline-flex items-center gap-2 border-b border-sage pb-0.5 font-medium text-sage hover:text-sage-deep"
                >
                  {page.related.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        {/* Approach */}
        <section className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY} grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
            <div>
              <Eyebrow>The approach</Eyebrow>
              <h2 className="mt-3 max-w-[14em] font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">
                {page.approachTitle}
              </h2>
            </div>
            <div className="space-y-4 self-end text-base leading-relaxed text-muted lg:text-lg">
              {page.approach.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Liz */}
        <section id="liz" className="bg-surface">
          <div className={`${shell} ${sectionY} grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-media">
                <Image
                  src={theme.photos.stepTablet.src}
                  alt="Liz Suarez looking at a tablet"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 16rem, 50vw"
                  className="object-cover"
                  style={{ objectPosition: theme.photos.stepTablet.objectPosition }}
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-media">
                <Image
                  src={theme.photos.stepConsult.src}
                  alt={theme.photos.stepConsult.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 16rem, 50vw"
                  className="object-cover"
                  style={{ objectPosition: theme.photos.stepConsult.objectPosition }}
                />
              </div>
            </div>
            <div>
              <Eyebrow>Your concierge practitioner</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">
                Liz, directly. One person who knows your story.
              </h2>
              <p className="mt-3 font-serif text-2xl text-sage-mid lg:text-3xl">
                {liz.name}
                <span className="ml-3 align-middle font-sans text-xs uppercase tracking-[0.18em] text-muted">{liz.role}</span>
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted lg:text-lg">{page.lizBody}</p>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section id="getting-started" className="border-t border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow>{treatmentStepsEyebrow}</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">
              {treatmentStepsTitle}
            </h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-10">
              {treatmentSteps.map((step, index) => (
                <li key={step.title} className="border-t border-ink/70 pt-4">
                  <p className="font-serif text-3xl tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted lg:text-base">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9">
              <Cta className="w-full sm:w-fit" testId="treatment-steps-cta" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="questions" className="border-t border-rule/80 bg-surface">
          <div className={`${shell} ${sectionY} grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">Before you book</h2>
            </div>
            <div className="divide-y divide-rule/80 border-y border-rule/80">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium leading-snug text-ink lg:text-lg [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="text-xl leading-none text-sage transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted lg:text-base">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Request a complimentary call: direct contact form, no quiz */}
        <section id="request-call" className="scroll-mt-6 bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY} grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16`}>
            <div className="lg:pt-4">
              <Eyebrow light>Complimentary call</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-6xl">{page.finalTitle}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/85 lg:text-lg">{page.finalBody}</p>
            </div>
            <ContactRequestForm
              angle={page.quiz}
              audience={("contactAudience" in page && page.contactAudience) || (page.slug === "hormone-health" ? "women" : "neutral")}
              contentName={page.contentName}
              note={page.notice}
            />
          </div>
        </section>
      </article>
      <StickyCta href={requestHref} label={treatmentCta} />
    </>
  );
}
