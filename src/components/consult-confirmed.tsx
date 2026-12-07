"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingEmbed } from "@/components/booking-embed";
import { Button } from "@/components/ui/button";
import { trackPurchase, trackSchedule } from "@/lib/marketing";

const payEventKey = "yhhc.pay.eventId";
const purchaseFiredKey = "yhhc.pay.purchaseFired";

export function ConsultConfirmed() {
  const [paid, setPaid] = useState<boolean | null>(null);
  const [eventId, setEventId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPaid = params.get("paid") === "1";
    setPaid(isPaid);
    const stored = sessionStorage.getItem(payEventKey) || crypto.randomUUID();
    setEventId(stored);
    if (!isPaid) return;
    if (sessionStorage.getItem(purchaseFiredKey) === stored) return;
    sessionStorage.setItem(purchaseFiredKey, stored);
    void trackPurchase(stored);
  }, []);

  if (paid === null) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-10" aria-busy="true">
        <div className="h-8 w-1/2 rounded bg-sand" />
      </div>
    );
  }

  if (!paid) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-10">
        <h1 className="font-serif text-4xl leading-tight tracking-[-0.02em]">Payment comes first</h1>
        <p className="mt-3 text-base leading-snug text-muted">
          This page opens after the payment provider sends you back. The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/book">Back to checkout</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-5 py-8">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">Virtual consult</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight tracking-[-0.02em]">Pick a time with Liz</h1>
      <p className="mt-3 text-base leading-snug text-muted">
        Your payment came through. Choose a time for the $150 virtual consult. Your $150 goes toward any treatment or bloodwork if you move ahead. In-clinic care, if you move ahead, is in
        Boca Raton.
      </p>
      <div className="mt-6">
        <BookingEmbed onBooked={eventId ? () => void trackSchedule(eventId) : undefined} />
      </div>
    </div>
  );
}
