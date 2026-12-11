"use client";

import Link from "next/link";
import { useState } from "react";
import {
  consentChoice,
  hasGlobalPrivacyControl,
  setConsent,
  withdrawConsent,
  type ConsentChoice,
} from "@/lib/consent";

export function PrivacyChoices() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [gpc, setGpc] = useState(false);

  function openPanel() {
    setChoice(consentChoice());
    setGpc(hasGlobalPrivacyControl());
    setOpen(true);
  }

  const trackingOn = !gpc && choice !== "declined";

  return (
    <>
      <button
        type="button"
        className="bg-transparent p-0 text-left text-inherit underline-offset-4 hover:underline"
        onClick={openPanel}
      >
        Privacy choices
      </button>
      {open ? (
        <div
          role="dialog"
          aria-labelledby="privacy-choices-title"
          className="fixed bottom-4 left-1/2 z-50 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 rounded-card border border-line bg-paper p-4 text-ink shadow-[0_-12px_40px_-24px_rgba(20,30,43,0.45)]"
        >
          <h2 id="privacy-choices-title" className="font-serif text-xl tracking-[-0.02em]">
            Your privacy choices
          </h2>
          <p className="mt-3 text-sm leading-snug text-muted">
            We use the Meta pixel to see which ads bring requests. Opting out stops the pixel in your browser and
            stops our server from sending events to Meta. It also clears Meta&apos;s cookies and our ad-details cookie
            on this device.
          </p>
          {gpc ? (
            <p className="mt-3 text-sm leading-snug text-ink">
              Global Privacy Control is on. We honor that signal, so Meta tracking stays off.
            </p>
          ) : (
            <p className="mt-3 text-sm font-medium text-ink">{trackingOn ? "Meta tracking is on." : "You're opted out."}</p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {gpc ? null : trackingOn ? (
              <button
                type="button"
                className="min-h-10 rounded-button bg-button px-4 text-sm font-medium text-white"
                onClick={() => {
                  withdrawConsent();
                  window.location.reload();
                }}
              >
                Opt out of Meta tracking
              </button>
            ) : (
              <button
                type="button"
                className="min-h-10 rounded-button bg-button px-4 text-sm font-medium text-white"
                onClick={() => {
                  setConsent("accepted");
                  setChoice("accepted");
                }}
              >
                Opt back in
              </button>
            )}
            <button
              type="button"
              className="min-h-10 rounded-button border border-line bg-paper px-4 text-sm font-medium text-ink"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <p className="mt-3 text-center text-sm">
            <Link href="/privacy" className="font-medium text-ink underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      ) : null}
    </>
  );
}
