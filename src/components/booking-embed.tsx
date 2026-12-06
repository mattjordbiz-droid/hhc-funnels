"use client";

import { useEffect, useState } from "react";
import { NeutralEvent } from "@/components/neutral-event";
import { isScheduleMessage } from "@/lib/schedule";

export function BookingEmbed({ onBooked }: { onBooked?: () => void } = {}) {
  const embedUrl = process.env.NEXT_PUBLIC_GHL_CALENDAR_EMBED_URL;
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!embedUrl) return;
    let origin = "";
    try {
      origin = new URL(embedUrl).origin;
    } catch {
      return;
    }

    function onMessage(event: MessageEvent) {
      if (event.origin !== origin) return;
      if (!isScheduleMessage(event.data)) return;
      setBooked(true);
      onBooked?.();
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [embedUrl, onBooked]);

  return (
    <div data-testid="result-booking">
      {embedUrl ? (
        <iframe
          title="Book your virtual consult"
          src={embedUrl}
          className="h-[760px] w-full rounded-[1.5rem] border border-line bg-paper"
        />
      ) : (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-sage/30 bg-paper px-6 py-12 text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
            Placeholder
          </p>
          <p className="mt-3 font-serif text-3xl text-sage-deep">GoHighLevel calendar</p>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            The scheduler will sit in this frame once the calendar link is added.
          </p>
        </div>
      )}
      {booked ? <NeutralEvent name="schedule" /> : null}
    </div>
  );
}
