export const consultOffer = {
  price: "$150",
  value: 150,
  currency: "USD",
  title: "Virtual consult",
  included: [
    "A $150 virtual consult with Liz Suarez",
    "Your $150 goes toward any treatment or bloodwork if you move ahead.",
    "Plan on about an hour, one on one, by video",
    "A personal next step from that conversation",
    "In-clinic care in Boca Raton if you move ahead",
  ],
  policy: "[POLICY: reschedule/cancel/refund, pending Liz]",
  walletNote: "Apple Pay and Google Pay are offered by the payment provider when your device supports them.",
} as const;

/** Stripe Payment Link or GoHighLevel order form. Card entry stays on that provider. */
export function consultPaymentUrl(reference: string) {
  const raw = process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (reference && !url.searchParams.has("client_reference_id")) {
      url.searchParams.set("client_reference_id", reference);
    }
    return url.toString();
  } catch {
    return null;
  }
}

export function bookPath(input: { angle: string; audience: string; arm?: "quiz" | "pay" | "video" }) {
  const params = new URLSearchParams({ angle: input.angle, audience: input.audience });
  if (input.arm) params.set("variant", input.arm);
  return `/book?${params.toString()}`;
}
