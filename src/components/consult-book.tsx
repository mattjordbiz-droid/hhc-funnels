"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/config/site";
import { readStoredArm, type TestArm } from "@/lib/arm-router";
import { JANE_BOOKING_URL } from "@/config/booking";
import { hasConsent } from "@/lib/consent";
import { trackJaneBooking } from "@/lib/meta-browser";
import { JANE_SCHEDULE_DELAY_MS } from "@/lib/meta-match";
import { consultOffer, consultPaymentUrl } from "@/lib/consult-payment";
import { validateContact, type ContactInput } from "@/lib/lead";
import { currentAttribution, trackLead } from "@/lib/marketing";

const payEventKey = "yhhc.pay.eventId";

const emptyContact: ContactInput = {
  firstName: "",
  email: "",
  phone: "",
  consentSmsEmail: false,
};

export function ConsultBook() {
  const [ready, setReady] = useState(false);
  const [step] = useState<"contact" | "checkout">("contact");
  const [angle, setAngle] = useState("energy");
  const [audience, setAudience] = useState("women");
  const [arm, setArm] = useState<TestArm | "">("");
  const [contact, setContact] = useState<ContactInput>(emptyContact);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [eventId, setEventId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextAngle = params.get("angle");
    const nextAudience = params.get("audience");
    if (nextAngle === "energy" || nextAngle === "weight-loss") setAngle(nextAngle);
    if (nextAudience === "women" || nextAudience === "men") setAudience(nextAudience);
    const stored = readStoredArm(
      nextAngle === "weight-loss" ? "weight-loss" : "energy",
      nextAudience === "men" ? "men" : "women",
    );
    setArm(stored ?? "");
    setReady(true);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateContact(contact);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setPending(true);
    setFormError(null);
    const id = crypto.randomUUID();
    const posted = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: contact.firstName,
        lastName: "",
        email: contact.email,
        phone: contact.phone,
        angle,
        audience,
        quizComplete: false,
        ctaVersion: "v1",
        arm,
        smsConsent: contact.consentSmsEmail,
        eventId: id,
        attribution: currentAttribution(),
        pagePath: window.location.pathname,
      }),
    });
    const delivery = (await posted.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!posted.ok || !delivery?.ok) {
      setPending(false);
      setFormError(delivery?.error || "We couldn't send that just now. Please try again.");
      return;
    }
    sessionStorage.setItem(payEventKey, id);
    setEventId(id);
    void trackLead({
      email: contact.email,
      phone: contact.phone,
      firstName: contact.firstName,
      eventId: id,
      contentName: `${angle}-${audience}`,
    });
    if (hasConsent()) {
      trackJaneBooking(`book-${angle}-${audience}`, `${angle}-${audience}`);
      window.setTimeout(() => {
        window.location.assign(JANE_BOOKING_URL);
      }, JANE_SCHEDULE_DELAY_MS);
    } else {
      window.location.assign(JANE_BOOKING_URL);
    }
    // Old card checkout stays below, unused. Booking and payment happen in Jane.
  }

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-8" aria-busy="true">
        <div className="h-8 w-2/3 rounded bg-sand" />
      </div>
    );
  }

  if (step === "checkout") {
    const paymentUrl = consultPaymentUrl(eventId);
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-8" data-testid="consult-checkout">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">Virtual consult</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight tracking-[-0.02em]">Your $150 virtual consult</h1>
        <p className="mt-3 text-base leading-snug text-muted">
          Your $150 goes toward any treatment or bloodwork if you move ahead. You&apos;ll pay before you pick a time.{" "}
          {consultOffer.walletNote}
        </p>
        <p className="mt-6 font-serif text-5xl">{consultOffer.price}</p>
        <ul className="mt-4 space-y-2">
          {consultOffer.included.map((item) => (
            <li key={item} className="text-base leading-snug">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-card border border-line bg-paper px-4 py-3 text-sm leading-relaxed text-muted">
          {consultOffer.policy}
        </p>
        {paymentUrl ? (
          <Button asChild size="lg" className="mt-5 w-full sm:w-fit">
            <a href={paymentUrl}>Continue to payment</a>
          </Button>
        ) : (
          <div className="mt-5 rounded-card border border-dashed border-sage/40 bg-paper px-5 py-8 text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">Card entry</p>
            <p className="mt-2 text-base leading-snug text-muted">
              The secure card form will open here once the payment link is added. You won't type a card into this page.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-xl px-5 py-8" noValidate>
      <h1 className="font-serif text-4xl leading-tight tracking-[-0.02em]">Where should we reach you?</h1>
      <p className="mt-3 text-base leading-snug text-muted">
        Then you&apos;ll book and pay for the $150 virtual consult. Your $150 goes toward any treatment or bloodwork if you move ahead.
      </p>
      <div className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="book-name">First name</Label>
          <Input
            id="book-name"
            name="firstName"
            autoComplete="given-name"
            value={contact.firstName}
            aria-invalid={Boolean(fieldErrors.firstName)}
            onChange={(event) => setContact((prev) => ({ ...prev, firstName: event.target.value }))}
          />
          {fieldErrors.firstName ? <p className="text-sm text-danger">{fieldErrors.firstName}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-email">Email</Label>
          <Input
            id="book-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={contact.email}
            aria-invalid={Boolean(fieldErrors.email)}
            onChange={(event) => setContact((prev) => ({ ...prev, email: event.target.value }))}
          />
          {fieldErrors.email ? <p className="text-sm text-danger">{fieldErrors.email}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="book-phone">Phone</Label>
          <Input
            id="book-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(561) 555-0100"
            value={contact.phone}
            aria-invalid={Boolean(fieldErrors.phone)}
            onChange={(event) => setContact((prev) => ({ ...prev, phone: event.target.value }))}
          />
          {fieldErrors.phone ? <p className="text-sm text-danger">{fieldErrors.phone}</p> : null}
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-4">
          <Checkbox
            id="book-sms"
            checked={contact.consentSmsEmail}
            onCheckedChange={(checked) => setContact((prev) => ({ ...prev, consentSmsEmail: checked === true }))}
          />
          <Label htmlFor="book-sms" className="text-sm font-normal leading-relaxed text-muted">
            {site.consent}
          </Label>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          Your details go to the practice. They aren't sent with your quiz answers.{" "}
          <Link href="/privacy" className="font-medium text-sage underline-offset-4 hover:underline">
            Privacy policy
          </Link>
        </p>
      </div>
      {formError ? <p className="mt-4 text-sm text-danger">{formError}</p> : null}
      <Button type="submit" size="lg" className="mt-5 w-full sm:w-fit" disabled={pending}>
        {pending ? "Sending…" : "Continue"}
      </Button>
    </form>
  );
}
