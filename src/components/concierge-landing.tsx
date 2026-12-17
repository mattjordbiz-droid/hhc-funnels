import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { MetaViewContent } from "@/components/meta-view-content";
import { StickyCta } from "@/components/sticky-cta";
import { Button } from "@/components/ui/button";
import {
  concierge,
  conciergeContentName,
  conciergeCta,
  conciergePageTag,
  conciergeQuizHref,
} from "@/config/concierge-page";
import { resolveConciergeHero } from "@/config/concierge-heroes";
import { liz } from "@/config/site";
import { theme, type BrandPhoto } from "@/config/theme";

const conciergeHeroPhoto: BrandPhoto = {
  src: "/photos/liz-laptop.webp",
  alt: "Liz Suarez working on a laptop",
  width: 1024,
  height: 1280,
  objectPosition: "center 20%",
};

/**
 * Premium concierge page draft. Editorial layout in the spirit of a private
 * medicine homepage, using the HHC brand palette and type. No video, one
 * priority image, native <details> FAQ, so it stays light on mobile.
 * Draft: PENDING LIZ'S APPROVAL.
 */

const shell = "mx-auto w-full max-w-[74rem] px-5 sm:px-8";
const sectionY = "py-12 lg:py-24";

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
  label = conciergeCta,
}: {
  inverse?: boolean;
  className?: string;
  testId?: string;
  label?: string;
}) {
  return (
    <Button asChild size="lg" variant={inverse ? "inverse" : "default"} className={`mx-0 ${className ?? ""}`}>
      <Link href={conciergeQuizHref} data-testid={testId}>
        {label}
      </Link>
    </Button>
  );
}

export function ConciergeLanding({ hero }: { hero?: string | string[] } = {}) {
  // Liz at her laptop, from the studio shoot (portrait crop of CFP04423-2).
  // Replaces the earlier portrait, which read as an in-person visit.
  // ?hero=a|b|c previews a draft hero; anything else keeps the current hero.
  const draft = resolveConciergeHero(hero);
  const portrait = draft ? draft.photo : conciergeHeroPhoto;
  const heroCopy = {
    eyebrow: draft?.eyebrow ?? concierge.eyebrow,
    title: draft?.title ?? concierge.title,
    sub: draft?.sub ?? concierge.sub,
    cta: draft?.cta ?? conciergeCta,
    note: draft?.note ?? concierge.heroNote,
    facts: draft?.facts ?? concierge.heroFacts,
  };
  // Draft B leads with the portrait on desktop, so Liz's face carries "being known".
  const portraitFirst = draft?.id === "b";

  return (
    <>
      <MetaViewContent contentName={conciergeContentName} />
      <article data-page-tag={conciergePageTag}>
        {/* Hero */}
        {/* Hero */}
        <section id="hero" className="border-b border-rule/80 bg-surface" data-hero-draft={draft?.id ?? "default"}>
          <div
            className={`${shell} grid items-center gap-8 pb-12 pt-8 lg:gap-16 lg:py-20 ${
              portraitFirst ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-[1.1fr_0.9fr]"
            }`}
          >
            <div className={portraitFirst ? "lg:order-2" : undefined}>
              <Eyebrow>{heroCopy.eyebrow}</Eyebrow>
              <h1 className="mt-4 max-w-[12em] font-serif text-[2.6rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-6xl lg:text-[4.75rem]">
                {heroCopy.title}
              </h1>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug text-muted lg:text-2xl">{heroCopy.sub}</p>
              <div id="hero-cta" className="mt-7">
                <Cta className="w-full sm:w-fit" testId="concierge-hero-cta" label={heroCopy.cta} />
                <p className="mt-3 max-w-md text-sm leading-snug text-muted">{heroCopy.note}</p>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-rule/80 pt-4 text-xs uppercase tracking-[0.14em] text-muted" aria-label="At a glance">
                {heroCopy.facts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-media lg:aspect-[4/5] ${
                portraitFirst ? "lg:order-1" : ""
              }`}
            >
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-cover"
                style={{ objectPosition: portrait.objectPosition }}
              />
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="bg-sage-deep text-cream">
          <div className={`${shell} py-10 lg:py-16`}>
            <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              {concierge.pillars.map((pillar) => (
                <li key={pillar.title} className="border-t border-cream/20 pt-4">
                  <h2 className="font-serif text-2xl leading-tight">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/80">{pillar.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Philosophy */}
        <section className="bg-surface">
          <div className={`${shell} ${sectionY} grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16`}>
            <div>
              <Eyebrow>{concierge.philosophyEyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-[14em] font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-6xl">
                {concierge.philosophyTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted lg:text-lg">{concierge.philosophyBody}</p>
            </div>
            <ul className="divide-y divide-rule/80 self-end border-y border-rule/80">
              {concierge.philosophyProblems.map((item, index) => (
                <li key={item} className="flex gap-4 py-3.5 text-sm text-ink lg:text-base">
                  <span className="font-serif text-lg tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Includes */}
        <section id="care" className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow>{concierge.includesEyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-[16em] font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">
              {concierge.includesTitle}
            </h2>
            <ul className="mt-8 grid gap-x-12 md:grid-cols-2 lg:mt-12">
              {concierge.includes.map((item, index) => (
                <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-rule/80 py-5 lg:py-6">
                  <span className="font-serif text-xl tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted lg:text-base">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">{concierge.includesNote}</p>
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
              <Eyebrow>{concierge.lizEyebrow}</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">{concierge.lizTitle}</h2>
              <p className="mt-3 font-serif text-2xl text-sage-mid lg:text-3xl">
                {liz.name}
                <span className="ml-3 align-middle font-sans text-xs uppercase tracking-[0.18em] text-muted">{liz.role}</span>
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted lg:text-lg">{concierge.lizBody}</p>
            </div>
          </div>
        </section>

        {/* Membership */}
        <section id="membership" className="border-y border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY} grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
            <div>
              <Eyebrow>{concierge.membershipEyebrow}</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">{concierge.membershipTitle}</h2>
            </div>
            <div className="self-end">
              <p className="text-base leading-relaxed text-muted lg:text-lg">{concierge.membershipBody}</p>
              <p className="mt-4 border-l-2 border-sage pl-4 font-serif text-xl text-ink lg:text-2xl">{concierge.membershipLine}</p>
              <p className="mt-4 text-sm leading-snug text-muted">{concierge.membershipNote}</p>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section id="getting-started" className="bg-surface">
          <div className={`${shell} ${sectionY}`}>
            <Eyebrow>{concierge.stepsEyebrow}</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">{concierge.stepsTitle}</h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-10">
              {concierge.steps.map((step, index) => (
                <li key={step.title} className="border-t border-ink/70 pt-4">
                  <p className="font-serif text-3xl tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted lg:text-base">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9">
              <Cta className="w-full sm:w-fit" testId="concierge-steps-cta" />
              <p className="mt-3 max-w-md text-sm leading-snug text-muted">{concierge.consultCost}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="questions" className="border-t border-rule/80 bg-surface-alt">
          <div className={`${shell} ${sectionY} grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div>
              <Eyebrow>{concierge.faqEyebrow}</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-5xl">{concierge.faqTitle}</h2>
            </div>
            <div className="divide-y divide-rule/80 border-y border-rule/80">
              {concierge.faqs.map((faq) => (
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

        {/* Closing */}
        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY} text-center`}>
            <h2 className="font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] lg:text-6xl">{concierge.finalTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/85 lg:text-lg">{concierge.finalBody}</p>
            <div className="mt-7 flex justify-center">
              <Cta inverse className="w-full sm:w-fit" testId="concierge-final-cta" />
            </div>
            <p className="mx-auto mt-3 max-w-md text-sm leading-snug text-cream/80">{concierge.consultCost}</p>
          </div>
        </section>
      </article>
      <StickyCta href={conciergeQuizHref} label={conciergeCta} />
    </>
  );
}
