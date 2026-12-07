import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaqList } from "@/components/faq-list";
import { FunnelVideo } from "@/components/funnel-video";
import { JANE_BOOKING_URL } from "@/config/booking";
import { holdJaneNavigation } from "@/lib/meta-browser";
import { heroVideoSlug, proofVideoSlug } from "@/lib/funnel-videos";
import { landingCtaHref, testArms } from "@/lib/test-arms";
import { VideoPlaceholder } from "@/components/placeholder-media";
import { RememberVariant } from "@/components/remember-variant";
import { MetaViewContent } from "@/components/meta-view-content";
import { SnapCarousel } from "@/components/snap-carousel";
import { StickyCta } from "@/components/sticky-cta";
import { WhyThisWorks } from "@/components/why-this-works";
import { Button } from "@/components/ui/button";
import { liz, site } from "@/config/site";
import { theme } from "@/config/theme";
import type { LandingBase, LandingVariant } from "@/lib/content";

const shell = "mx-auto w-full max-w-[70rem] px-5 sm:px-8";
const sectionY = "py-8 lg:py-16";

function Eyebrow({
  index,
  children,
  light = false,
}: {
  index?: string;
  children: ReactNode;
  light?: boolean;
}) {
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

const stepPhotos = [theme.photos.stepTablet, theme.photos.stepConsult, theme.photos.stepChairs] as const;

function CtaControl({
  href,
  funnel,
  inverse = false,
  className,
  testId,
}: {
  href: string;
  funnel: string;
  inverse?: boolean;
  className?: string;
  testId?: string;
}) {
  const jane = href === JANE_BOOKING_URL;
  return (
    <Button asChild size="lg" variant={inverse ? "inverse" : "default"} className={className}>
      {jane ? (
        <a href={href} data-testid={testId} onClick={(event) => holdJaneNavigation(event, funnel)}>
          {site.cta}
        </a>
      ) : (
        <Link href={href} data-testid={testId}>
          {site.cta}
        </Link>
      )}
    </Button>
  );
}

export function LandingPage({ page, variant }: { page: LandingBase; variant: LandingVariant }) {
  const video = variant.images.find((slot) => slot.kind === "video");
  const portrait = theme.photos.waitingRoom;
  const reframe = variant.reframe ?? page.reframe;
  const finalCta = variant.finalCta ?? page.finalCta;
  const different = variant.different ?? page.different;
  const faqs = [
    ...page.faqs
      .filter((faq) => !variant.omitFaqs?.includes(faq.question))
      .map((faq) => variant.faqOverrides?.find((item) => item.question === faq.question) ?? faq),
    ...(variant.extraFaqs ?? []),
  ];
  const stepPhotos = [
    theme.photos.stepTablet,
    theme.photos.stepConsult,
    variant.id === "men" && (variant.angle === "energy" || variant.angle === "weight-loss")
      ? theme.photos.withMan
      : variant.id === "men"
        ? theme.photos.stepChairMan
        : theme.photos.stepChairs,
  ] as const;
  const quizHref = `${page.quizPath}?angle=${variant.angle}&audience=${variant.id}`;
  const funnel = `${variant.angle}-${variant.id}`;
  const ctaHref = landingCtaHref(
    quizHref,
    JANE_BOOKING_URL,
    testArms.funnelPayToBook &&
      (variant.angle === "energy" || variant.angle === "weight-loss") &&
      (variant.id === "women" || variant.id === "men"),
  );
  const heroSlug = heroVideoSlug(variant.angle, variant.id);
  const lead =
    (variant.angle === "energy" || variant.angle === "weight-loss") &&
    (variant.id === "women" || variant.id === "men");

  const soundFamiliar = (index: string, className: string) => (
    <section className={className}>
      <div className={`${shell} ${sectionY}`}>
        <Eyebrow index={index}>Sound familiar?</Eyebrow>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
          Sound familiar?
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-snug text-muted lg:text-lg">
          {variant.situationIntro}
        </p>
        <ul className="mt-4 grid gap-2 md:grid-cols-2 lg:mt-5 lg:gap-3">
          {variant.situations.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-card border border-line bg-paper px-3.5 py-2.5 text-base leading-snug lg:px-4 lg:py-3"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  const itsNotYou = (index: string) => (
    <section className="bg-sage-deep text-cream">
      <div className={`${shell} ${sectionY}`}>
        <div className="max-w-3xl">
          <Eyebrow index={index} light>
            It&apos;s not you
          </Eyebrow>
          <h2 className="mt-2 font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">
            {reframe.title}
          </h2>
          <div className="mt-3 space-y-2 text-base leading-snug text-cream/85 lg:mt-4 lg:space-y-3 lg:text-lg">
            {reframe.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const whyDifferent = (index: string, className: string) => (
    <section className={className}>
      <div className={`${shell} ${sectionY}`}>
        <Eyebrow index={index}>Why we&apos;re different</Eyebrow>
        <h2 className="mt-2 max-w-3xl font-serif text-3xl leading-[1.1] tracking-[-0.02em] lg:text-4xl">
          A quick appointment looks at a few numbers. We look at the whole picture.
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-snug text-muted lg:text-lg">{different.lede}</p>
        <ol className="mt-4 grid gap-2 md:grid-cols-2 lg:mt-5 lg:gap-3">
          {different.points.map((point, index) => (
            <li key={point.title} className="rounded-card border border-line bg-paper p-4 lg:p-5">
              <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 font-serif text-xl lg:text-2xl">{point.title}</h3>
              <p className="mt-1.5 text-sm leading-snug text-muted lg:mt-2 lg:text-base">{point.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

  const howItWorks = (index: string, className: string) => (
    <section id="how-it-works" className={className}>
      <div className={`${shell} ${sectionY}`}>
        <Eyebrow index={index}>How it works</Eyebrow>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
          Three steps. Then a plan.
        </h2>
        <SnapCarousel label="How it works" className="mt-4 lg:mt-5" gridClassName="md:grid-cols-3 md:gap-4 lg:gap-3">
          {page.steps.map((step, index) => {
            const photo = stepPhotos[index];
            return (
              <div key={step.title} className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper">
                {photo ? (
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 22rem, 85vw"
                      className="object-cover"
                      style={{ objectPosition: photo.objectPosition }}
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-sans text-xs font-semibold tracking-[0.16em] text-sage-mid tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-muted">
                    {variant.stepBodies?.[index] ?? step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </SnapCarousel>
        <div className="mx-auto mt-6 w-full max-w-[26.25rem] rounded-card border border-line bg-paper p-3 md:mt-8 md:p-4">
          <FunnelVideo slug={proofVideoSlug} label="Liz on a quick appointment" lazy />
        </div>
        <div className="mt-5 lg:mt-6">
          <CtaControl href={ctaHref} funnel={funnel} className="w-full sm:w-fit" />
        </div>
      </div>
    </section>
  );

  const meetLiz = (index: string, className: string) => (
    <section className={className}>
      <div className={`${shell} ${sectionY}`}>
        <Eyebrow index={index}>Who you&apos;ll be with</Eyebrow>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
          Meet {liz.name}
        </h2>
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
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">{liz.role}</p>
              <h3 className="mt-1 font-serif text-3xl lg:text-4xl">{liz.name}</h3>
              <p className="mt-2 text-sm leading-snug text-muted lg:mt-3 lg:text-base">{liz.bio}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const stories = (index: string, className: string) => (
    <section className={className}>
      <div className={`${shell} ${sectionY}`}>
        <Eyebrow index={index}>Stories</Eyebrow>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
          Notes from people in care
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-snug text-muted lg:text-lg">
          We don&apos;t publish stories we don&apos;t have. Real notes will sit in cards like these.
        </p>
        <SnapCarousel label="Testimonials" className="mt-4 lg:mt-5" gridClassName="md:grid-cols-3 md:gap-4 lg:gap-3">
          {variant.testimonials.map((slot) => (
            <div key={slot.id} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-dashed border-sage/30 bg-paper p-4 lg:p-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage">
                  Testimonial coming soon
                </p>
                <p className="mt-2 text-sm leading-snug text-muted">{slot.slotLabel}</p>
                <dl className="mt-4 space-y-2.5 lg:mt-4 lg:space-y-3">
                  {["Name", "Age", "Short quote"].map((term) => (
                    <div key={term}>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        {term}
                      </dt>
                      <dd className="mt-1 text-sm text-ink/35">Coming soon</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto pt-4 text-xs text-muted">Individual experiences vary</p>
              </article>
            </div>
          ))}
        </SnapCarousel>
      </div>
    </section>
  );

  const questions = (index: string, className: string) => (
    <section className={className}>
      <div className={`${shell} ${sectionY}`}>
        <div className="max-w-3xl">
          <Eyebrow index={index}>Questions</Eyebrow>
          <h2 className="mt-2 font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">
            Before you book
          </h2>
          <FaqList faqs={faqs} />
        </div>
      </div>
    </section>
  );

  return (
    <>
      <RememberVariant funnel={page.id} variant={variant.id} angle={variant.angle} />
      <MetaViewContent contentName={funnel} />
      <article data-variant={variant.id}>
        <section id="hero" className="overflow-hidden bg-surface">
          <div className={`${shell} pb-8 pt-5 lg:pb-16 lg:pt-12`}>
            <Eyebrow>{variant.eyebrow}</Eyebrow>
            {variant.notice ? (
              <p className="mt-2 inline-flex rounded-button bg-clay-soft px-3 py-1 text-sm font-medium text-clay-deep md:mt-3">
                {variant.notice}
              </p>
            ) : null}
            <div className="mt-3 grid items-center gap-4 md:mt-4 md:grid-cols-2 md:gap-x-10 md:gap-y-4">
              <div className="md:col-start-1 md:row-start-1">
                <h1 className="max-w-[12em] font-serif text-[2.15rem] leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl lg:text-[4rem]">
                  {variant.title}
                </h1>
                <p className="mt-3 max-w-xl text-base leading-snug text-muted lg:mt-3 lg:text-lg lg:leading-snug">
                  {variant.sub}
                </p>
              </div>
              <div className="md:col-start-2 md:row-span-2 md:row-start-1">
                {heroSlug ? (
                  <FunnelVideo slug={heroSlug} label="Liz" />
                ) : (
                  <VideoPlaceholder label={video?.label ?? "Placeholder for Liz's video"} />
                )}
              </div>
              <div id="hero-cta" className="text-center md:col-start-1 md:row-start-2">
                <CtaControl href={ctaHref} funnel={funnel} className="w-full sm:w-fit" testId="hero-cta" />
                <p className="mt-2 text-center text-sm text-muted">About 2 minutes. One question at a time.</p>
              </div>
            </div>
          </div>
        </section>

        {lead && variant.id === "women" ? (
          <>
            {itsNotYou("02")}
            {whyDifferent("03", "bg-surface")}
            {soundFamiliar("04", "bg-surface-alt")}
            {howItWorks("05", "bg-surface")}
            <WhyThisWorks className="bg-surface-alt" />
            {meetLiz("07", "bg-surface")}
            {questions("08", "border-t border-rule/80 bg-surface-alt")}
          </>
        ) : lead ? (
          <>
            {itsNotYou("02")}
            {whyDifferent("03", "bg-surface")}
            {stories("04", "bg-surface-alt")}
            {soundFamiliar("05", "bg-surface")}
            {howItWorks("06", "border-y border-rule/80 bg-surface-alt")}
            <WhyThisWorks className="bg-surface" />
            {meetLiz("08", "bg-surface-alt")}
            {questions("09", "border-t border-rule/80 bg-surface")}
          </>
        ) : variant.id === "women" ? (
          <>
            {soundFamiliar("02", "border-y border-rule/80 bg-surface-alt")}
            {itsNotYou("03")}
            {whyDifferent("04", "bg-surface")}
            {howItWorks("05", "border-y border-rule/80 bg-surface-alt")}
            {meetLiz("06", "bg-surface")}
            {questions("07", "border-t border-rule/80 bg-surface")}
          </>
        ) : (
          <>
            {soundFamiliar("02", "border-y border-rule/80 bg-surface-alt")}
            {itsNotYou("03")}
            {whyDifferent("04", "bg-surface")}
            {howItWorks("05", "border-y border-rule/80 bg-surface-alt")}
            {meetLiz("06", "bg-surface")}
            {stories("07", "bg-surface-alt")}
            {questions("08", "border-t border-rule/80 bg-surface")}
          </>
        )}

        <section className="bg-sage-deep text-cream">
          <div className={`${shell} ${sectionY}`}>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em] lg:text-4xl">
                {finalCta.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-snug text-cream/85 lg:mt-3 lg:text-lg">
                {finalCta.body}
              </p>
              <CtaControl href={ctaHref} funnel={funnel} inverse className="mt-5 w-full sm:w-fit" />
            </div>
          </div>
        </section>
      </article>
      <StickyCta
        href={ctaHref}
        onClick={ctaHref === JANE_BOOKING_URL ? (event) => holdJaneNavigation(event, funnel) : undefined}
      />
    </>
  );
}
