"use client";

import { useId, useState } from "react";
import type { Faq } from "@/lib/content";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<boolean[]>(() => faqs.map(() => false));

  return (
    <div className="mt-4 divide-y divide-line border-y border-line lg:mt-4">
      {faqs.map((faq, index) => {
        const isOpen = open[index] ?? false;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <div key={faq.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 py-3 text-left"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((current) => current.map((value, item) => (item === index ? !value : value)))
                }
              >
                <span className="text-base font-medium leading-snug lg:text-lg">{faq.question}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-button border border-line text-lg leading-none text-sage ${
                    isOpen ? "bg-sage text-cream" : ""
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="max-w-2xl pb-3 text-sm leading-snug text-muted lg:pb-4 lg:text-base">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
