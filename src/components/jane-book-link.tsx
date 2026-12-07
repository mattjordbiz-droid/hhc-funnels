"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { JANE_BOOKING_URL } from "@/config/booking";
import { holdJaneNavigation } from "@/lib/meta-browser";

export const consultCredit =
  "Your $150 goes toward any treatment or bloodwork if you move ahead.";

export function JaneBookingBlock({ funnel, contentName }: { funnel: string; contentName?: string }) {
  return (
    <div id="booking" className="scroll-mt-6 text-center">
      <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em]">Book your virtual consult</h2>
      <p className="mx-auto mt-3 max-w-md text-base leading-snug text-muted">
        Pick a time that works for you in Liz&apos;s booking calendar.
      </p>
      <div className="mt-5">
        <JaneBookLink funnel={funnel} contentName={contentName} className="w-full sm:w-fit">
          Choose my consult time
        </JaneBookLink>
      </div>
    </div>
  );
}

export function JaneBookLink({
  funnel,
  contentName,
  children,
  className,
  variant = "default",
  onTrack,
}: {
  funnel: string;
  contentName?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "inverse";
  onTrack?: () => void;
}) {
  return (
    <Button asChild size="lg" variant={variant} className={className}>
      <a
        href={JANE_BOOKING_URL}
        onClick={(event) => {
          holdJaneNavigation(event, funnel, contentName);
          onTrack?.();
        }}
      >
        {children}
      </a>
    </Button>
  );
}
