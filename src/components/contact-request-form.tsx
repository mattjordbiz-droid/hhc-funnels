"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/config/site";
import { validateContact } from "@/lib/lead";
import { currentAttribution, trackLead } from "@/lib/marketing";

/**
 * Direct contact form for /concierge and the Google treatment pages
 * (19 Dec 2026). No quiz: visitors leave contact details so the practice can
 * call them. Since 25 Dec 2026 the form copy says a staff member calls, and
 * frames the call as a non-medical fit call. Posts the same fields the quiz contact step posts to /api/lead.
 * The page tag (page-concierge, page-<treatment>) comes from landing_path,
 * which is set to this page so the tag is right even if the visitor saw
 * another page earlier in the visit.
 */

type Fields = { firstName: string; email: string; phone: string; consentSmsEmail: boolean };

export function ContactRequestForm({
  angle,
  audience,
  contentName,
  note,
}: {
  angle: "energy" | "weight-loss";
  audience: "neutral" | "women" | "men";
  contentName: string;
  /** Optional line above the fields, for example the 18+ note. */
  note?: string;
}) {
  const [fields, setFields] = useState<Fields>({ firstName: "", email: "", phone: "", consentSmsEmail: false });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setPending(true);
    setFormError(null);
    const eventId = crypto.randomUUID();
    const pagePath = window.location.pathname;
    try {
      const posted = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fields.firstName,
          lastName: "",
          email: fields.email,
          phone: fields.phone,
          angle,
          audience,
          quizComplete: false,
          smsConsent: fields.consentSmsEmail,
          eventId,
          attribution: { ...currentAttribution(), landing_path: pagePath },
          pagePath,
        }),
      });
      const delivery = (await posted.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!posted.ok || !delivery?.ok) {
        setPending(false);
        setFormError("That didn't send just now. Please check your details and try again.");
        return;
      }
    } catch {
      setPending(false);
      setFormError("That didn't send just now. Please try again.");
      return;
    }
    void trackLead({
      email: fields.email,
      phone: fields.phone,
      firstName: fields.firstName,
      eventId,
      contentName,
    });
    setPending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        data-testid="contact-request-confirmation"
        className="rounded-media border border-line bg-paper p-6 text-left sm:p-8"
      >
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-sage">Request received</p>
        <h3 className="mt-3 font-serif text-3xl leading-tight text-ink">
          Thank you{fields.firstName.trim() ? `, ${fields.firstName.trim()}` : ""}.
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted">
          A staff member will contact you for your complimentary call. This is not a medical consultation. It&apos;s to make sure this is the right fit for you.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-testid="contact-request-form"
      className="rounded-media border border-line bg-paper p-6 text-left sm:p-8"
    >
      {note ? <p className="mb-5 text-sm font-medium text-clay-deep">{note}</p> : null}
      <div className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="request-name">First name</Label>
          <Input
            id="request-name"
            name="firstName"
            autoComplete="given-name"
            value={fields.firstName}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "request-name-error" : undefined}
            onChange={(e) => setFields((p) => ({ ...p, firstName: e.target.value }))}
          />
          {errors.firstName ? (
            <p id="request-name-error" role="alert" className="text-sm text-danger">
              {errors.firstName}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="request-phone">Phone</Label>
          <Input
            id="request-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(561) 555-0100"
            value={fields.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "request-phone-error" : undefined}
            onChange={(e) => setFields((p) => ({ ...p, phone: e.target.value }))}
          />
          {errors.phone ? (
            <p id="request-phone-error" role="alert" className="text-sm text-danger">
              {errors.phone}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="request-email">Email</Label>
          <Input
            id="request-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={fields.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "request-email-error" : undefined}
            onChange={(e) => setFields((p) => ({ ...p, email: e.target.value }))}
          />
          {errors.email ? (
            <p id="request-email-error" role="alert" className="text-sm text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
          <Checkbox
            id="request-consent"
            checked={fields.consentSmsEmail}
            onCheckedChange={(checked) => setFields((p) => ({ ...p, consentSmsEmail: checked === true }))}
          />
          <Label htmlFor="request-consent" className="text-sm font-normal leading-relaxed text-muted">
            {site.consent}
          </Label>
        </div>
      </div>
      {formError ? (
        <p role="alert" className="mt-4 text-sm text-danger">
          {formError}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="mx-0 mt-6 w-full" disabled={pending} data-testid="contact-request-submit">
        {pending ? "Sending…" : "Request a complimentary call"}
      </Button>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Your details go to the practice so a staff member can contact you. They aren&apos;t sent to advertising platforms.{" "}
        <Link href="/privacy" className="font-medium text-sage underline-offset-4 hover:underline">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}
