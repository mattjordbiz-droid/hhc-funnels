"use client";

import { useEffect, useState } from "react";
import { consentChangeEvent, hasConsent } from "@/lib/consent";
import { consumeEventSlot, leadEventKey, scheduleEventKey } from "@/lib/storage";

export function NeutralEvent({ name }: { name: "lead" | "schedule" }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const key = name === "lead" ? leadEventKey : scheduleEventKey;
    let armed = false;
    const arm = () => {
      if (armed || !hasConsent()) return;
      if (!consumeEventSlot(key)) return;
      armed = true;
      setSrc(name === "lead" ? "/events/lead" : "/events/schedule");
    };
    const frame = window.setTimeout(arm, 0);
    window.addEventListener(consentChangeEvent, arm);
    return () => {
      window.clearTimeout(frame);
      window.removeEventListener(consentChangeEvent, arm);
    };
  }, [name]);

  if (!src) return null;

  return (
    <iframe
      src={src}
      title={name === "lead" ? "Lead event" : "Schedule event"}
      className="pointer-events-none absolute h-px w-px border-0 opacity-0"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
