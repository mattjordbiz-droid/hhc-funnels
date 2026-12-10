"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { consentChoice, consentOpenEvent, setConsent, withdrawConsent } from "@/lib/consent";

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = window.setTimeout(() => setOpen(consentChoice() === null), 0);
    const reopen = () => setOpen(true);
    window.addEventListener(consentOpenEvent, reopen);
    return () => {
      window.clearTimeout(frame);
      window.removeEventListener(consentOpenEvent, reopen);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper px-5 py-3 shadow-[0_-12px_40px_-24px_rgba(20,30,43,0.45)]"
    >
      <div className="mx-auto flex max-w-[70rem] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-snug text-muted">
          We use cookies and the Meta pixel to measure visits and ads. They stay off unless you accept.{" "}
          <Link href="/privacy" className="font-medium text-ink underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex justify-center gap-2 self-center sm:self-auto">
          <button
            type="button"
            className="min-h-10 rounded-button border border-line bg-paper px-4 text-sm font-medium text-ink"
            onClick={() => {
              withdrawConsent();
              setOpen(false);
            }}
          >
            Not now
          </button>
          <button
            type="button"
            className="min-h-10 rounded-button bg-button px-4 text-sm font-medium text-white"
            onClick={() => {
              setConsent("accepted");
              setOpen(false);
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
