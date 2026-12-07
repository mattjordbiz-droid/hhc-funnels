"use client";

import { JaneBookingBlock } from "@/components/jane-book-link";

/** Old calendar embed is unused. Booking goes to Jane. */
export function BookingEmbed({ funnel = "booking" }: { onBooked?: () => void; funnel?: string } = {}) {
  return <JaneBookingBlock funnel={funnel} />;
}
