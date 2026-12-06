"use client";

import { bookPath } from "@/lib/consult-payment";
import { quizBookCta, quizInClinicLine, quizLizIntro, quizPractitionerName, quizResultFaqs } from "@/lib/direct-quiz";
import { site } from "@/config/site";
import { FaqList } from "@/components/faq-list";

const posters: Record<string, string> = {
  "energy:women": "https://hhc-media.vercel.app/videos/posters/energy-women-hero-9x16.jpg",
  "energy:men": "https://hhc-media.vercel.app/videos/posters/energy-men-hero-9x16.jpg",
  "weight-loss:women": "https://hhc-media.vercel.app/videos/posters/weightloss-women-hero-9x16.jpg",
  "weight-loss:men": "https://hhc-media.vercel.app/videos/posters/weightloss-men-hero-9x16.jpg",
};

export function VideoArm({
  angle,
  audience,
  headline,
}: {
  angle: "energy" | "weight-loss";
  audience: "women" | "men";
  headline: string;
}) {
  const poster = posters[`${angle}:${audience}`];
  const videoUrl = process.env.NEXT_PUBLIC_LIZ_LONG_VIDEO_URL?.trim() || "";
  const href = bookPath({ angle, audience, arm: "video" });
  const faqs = quizResultFaqs().map((item) => ({ question: item.question, answer: item.answer }));

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-28 pt-6 md:pb-16">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">{quizPractitionerName}</p>
      <h1 className="mt-2 max-w-xl font-serif text-4xl leading-tight tracking-[-0.02em] md:text-5xl">{headline}</h1>
      <p className="mt-3 max-w-xl text-base leading-snug text-muted">
        About 10 to 15 minutes with Liz Suarez. Then you can book the $150 virtual consult.
      </p>
      <div className="relative mt-6 overflow-hidden rounded-media bg-sage-deep">
        {videoUrl ? (
          <video
            className="aspect-video w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={poster}
            src={videoUrl}
            aria-label="Liz Suarez"
          />
        ) : (
          <div className="relative aspect-video">
            {poster ? (
              // Poster is hosted for the later long cut. It is not a before or after photo.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={poster} alt="" className="h-full w-full object-cover" />
            ) : null}
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-sage-deep/80 to-transparent p-5">
              <p className="font-serif text-2xl text-cream">Video coming soon</p>
            </div>
          </div>
        )}
      </div>
      <div className="mt-6">
        <a
          href={href}
          className="inline-flex min-h-14 w-full items-center justify-center rounded-button bg-button px-7 text-base font-medium text-white sm:w-auto"
        >
          {quizBookCta}
        </a>
        <p className="mt-3 text-sm leading-snug text-muted">{quizInClinicLine}</p>
      </div>
      <section className="mt-10 max-w-xl">
        <h2 className="font-serif text-3xl leading-tight">Liz Suarez</h2>
        <p className="mt-3 text-base leading-snug text-muted">{quizLizIntro()}</p>
      </section>
      <section className="mt-10">
        <h2 className="font-serif text-3xl leading-tight">Questions</h2>
        <FaqList faqs={faqs} />
      </section>
      <p className="mt-8 text-sm leading-relaxed text-muted">{site.disclaimer}</p>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pt-3 backdrop-blur-md md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={href}
          className="flex min-h-12 w-full items-center justify-center rounded-button bg-button px-4 text-center text-[0.95rem] font-medium text-white"
        >
          {quizBookCta}
        </a>
      </div>
    </article>
  );
}
