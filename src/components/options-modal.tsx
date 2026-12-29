"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * "Show all ... options" button that opens a scrollable popup listing every
 * option from yourholistichealthconcierge.com with a short breakdown
 * (Liz's feedback, 25 Dec 2026). Used on /iv-therapy and /bloodwork.
 *
 * Accessible dialog: role="dialog", aria-modal, labelled by its title,
 * Escape and backdrop click close it, a clear close button, focus moves to
 * the close button on open and back to the trigger on close, Tab stays
 * inside, and the page behind does not scroll. The list scrolls inside the
 * dialog on mobile and desktop.
 */

export type OptionMenuItem = { title: string; body: string };

export function OptionsModal({
  buttonLabel,
  eyebrow,
  title,
  intro,
  options,
  footnote,
  testId,
}: {
  buttonLabel: string;
  eyebrow: string;
  title: string;
  intro?: string;
  options: readonly OptionMenuItem[];
  footnote?: string;
  testId: string;
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="lg"
        className="mx-0 w-full sm:w-fit"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        data-testid={`${testId}-button`}
      >
        {buttonLabel}
      </Button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
          data-testid={`${testId}-backdrop`}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-media border border-rule/80 bg-surface text-ink shadow-2xl sm:max-h-[85dvh] sm:rounded-media"
            data-testid={`${testId}-dialog`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule/80 px-5 py-5 sm:px-8 sm:py-6">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-sage md:text-[0.72rem]">{eyebrow}</p>
                <h2 id={titleId} className="mt-2 font-serif text-3xl font-medium leading-[1.06] tracking-[-0.015em] sm:text-4xl">
                  {title}
                </h2>
                {intro ? <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{intro}</p> : null}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-2xl leading-none text-ink hover:border-sage-mid hover:bg-mist"
                data-testid={`${testId}-close`}
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-2 sm:px-8"
              data-testid={`${testId}-list`}
            >
              <ul className="divide-y divide-rule/80">
                {options.map((option, index) => (
                  <li key={option.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 sm:py-5">
                    <span className="font-serif text-lg tabular-nums text-sage">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-serif text-xl leading-tight sm:text-2xl">{option.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{option.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {footnote ? <p className="border-t border-rule/80 py-4 text-xs leading-relaxed text-muted">{footnote}</p> : null}
            </div>
            <div className="border-t border-rule/80 px-5 py-4 sm:px-8">
              <Button type="button" variant="outline" className="mx-0 w-full sm:w-fit" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
