import type { ReactNode } from "react";
import { site } from "@/config/site";

export type LegalSection = {
  heading: string;
  paragraphs?: ReactNode[];
  bullets?: string[];
  after?: ReactNode[];
  contact?: boolean;
};

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 md:py-20">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
        Effective {site.legalEffective}
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-[-0.02em] md:text-5xl">{title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl tracking-[-0.02em] md:text-3xl">{section.heading}</h2>
            {section.paragraphs?.map((paragraph, index) => (
              <p key={`${section.heading}-p-${index}`} className="mt-4 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.after?.map((paragraph, index) => (
              <p key={`${section.heading}-a-${index}`} className="mt-4 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            {section.contact ? (
              <p className="mt-4 leading-relaxed">
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="font-medium text-sage underline-offset-4 hover:underline"
                >
                  {site.contactEmail}
                </a>
              </p>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
