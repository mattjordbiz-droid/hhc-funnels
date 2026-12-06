"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { JANE_BOOKING_URL } from "@/config/booking";
import { trackBookClick } from "@/lib/book-click";

export function JaneBookLink({
  funnel,
  children,
  className,
  variant = "default",
  onTrack,
}: {
  funnel: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "inverse";
  onTrack?: () => void;
}) {
  return (
    <Button asChild size="lg" variant={variant} className={className}>
      <a
        href={JANE_BOOKING_URL}
        onClick={() => {
          trackBookClick(funnel);
          onTrack?.();
        }}
      >
        {children}
      </a>
    </Button>
  );
}
