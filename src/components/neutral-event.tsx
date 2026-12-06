"use client";

import { useEffect, useState } from "react";
import { consumeEventSlot, leadEventKey, scheduleEventKey } from "@/lib/storage";

export function NeutralEvent({ name }: { name: "lead" | "schedule" }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const key = name === "lead" ? leadEventKey : scheduleEventKey;
    const frame = window.setTimeout(() => {
      if (!consumeEventSlot(key)) return;
      setSrc(name === "lead" ? "/events/lead" : "/events/schedule");
    }, 0);
    return () => window.clearTimeout(frame);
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
