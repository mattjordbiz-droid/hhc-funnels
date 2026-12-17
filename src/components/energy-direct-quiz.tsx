"use client";

import { followUpDirectContactStepLine } from "@/config/follow-up";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/config/site";
import { theme } from "@/config/theme";
import { readStoredArm } from "@/lib/arm-router";
import { isQuizSplitSide, quizHook, scoreDirectQuiz, type DirectQuiz } from "@/lib/direct-quiz";
import { validateContact, type ContactInput } from "@/lib/lead";
import { currentAttribution, trackLead, trackQuizComplete, trackQuizStart } from "@/lib/marketing";
import { cn } from "@/lib/utils";

function storageKey(quiz: DirectQuiz) {
  return quiz.id === "energy-women" ? "yhhc.energy-direct-quiz" : `yhhc.direct-quiz.${quiz.id}`;
}
const portrait = theme.photos.waitingRoom;

const emptyContact: ContactInput = {
  firstName: "",
  email: "",
  phone: "",
  consentSmsEmail: false,
};

type SavedQuiz = {
  answers: Record<string, string>;
  contact: ContactInput;
  outcome: string | null;
  submitted: boolean;
};

function readSaved(quiz: DirectQuiz): SavedQuiz | null {
  try {
    const raw = sessionStorage.getItem(storageKey(quiz));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedQuiz>;
    if (!parsed || typeof parsed.answers !== "object" || parsed.answers === null) return null;
    return {
      answers: parsed.answers as Record<string, string>,
      contact: { ...emptyContact, ...parsed.contact, consentSmsEmail: parsed.contact?.consentSmsEmail === true },
      outcome: typeof parsed.outcome === "string" ? parsed.outcome : null,
      submitted: parsed.submitted === true,
    };
  } catch {
    return null;
  }
}

function writeSaved(quiz: DirectQuiz, value: SavedQuiz) {
  sessionStorage.setItem(storageKey(quiz), JSON.stringify(value));
}

export function EnergyQuizBar() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-14 max-w-3xl items-center px-5">
        <div className="cursor-default rounded-control">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={theme.logo.src} alt={theme.logo.alt} className="h-8 w-auto" />
        </div>
      </div>
    </header>
  );
}

export function DirectQuizFlow({ quiz }: { quiz: DirectQuiz }) {
  const [ready, setReady] = useState(false);
  const [hook, setHook] = useState(quizHook(quiz, null));
  const [splitSide, setSplitSide] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState<ContactInput>(emptyContact);
  const [submitted, setSubmitted] = useState(false);
  const [returnVisit, setReturnVisit] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const lock = useRef(false);
  const leaving = useRef(false);

  useEffect(() => {
    const saved = readSaved(quiz);
    const params = new URLSearchParams(window.location.search);
    setHook(quizHook(quiz, params.get(quiz.experiment.hookParam)));
    const side = params.get(quiz.experiment.variantParam) ?? "";
    setSplitSide(isQuizSplitSide(side) ? side : "");
    if (saved) {
      setAnswers(saved.answers);
      setContact(saved.contact);
      setSubmitted(saved.submitted);
      setReturnVisit(saved.submitted);
      const firstOpen = quiz.questions.findIndex((question) => !saved.answers[question.id]);
      setStep(firstOpen === -1 ? quiz.questions.length : firstOpen);
    }
    setReady(true);
    trackQuizStart();
  }, [quiz]);

  useEffect(() => {
    if (!ready || leaving.current) return;
    const outcome = scoreDirectQuiz(quiz, answers);
    writeSaved(quiz, { answers, contact, outcome, submitted });
  }, [answers, contact, quiz, ready, submitted]);

  const total = quiz.questions.length;
  const onContact = step >= total;
  const question = quiz.questions[step];
  const progress = onContact ? total + 1 : step + 1;

  function choose(optionId: string) {
    if (!question || pending || lock.current) return;
    lock.current = true;
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
    setFormError(null);
    window.setTimeout(() => {
      setStep((current) => Math.min(current + 1, total));
      lock.current = false;
    }, 160);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateContact(contact);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    const outcome = scoreDirectQuiz(quiz, answers);
    if (!outcome) {
      setFormError("Please answer each question, then we'll show your type.");
      setStep(quiz.questions.findIndex((item) => !answers[item.id]));
      return;
    }
    setPending(true);
    setFormError(null);
    const eventId = crypto.randomUUID();
    const attribution = currentAttribution();
    if (!attribution.landing_path) attribution.landing_path = quiz.path;
    const posted = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: contact.firstName,
        lastName: "",
        email: contact.email,
        phone: contact.phone,
        angle: quiz.angle,
        audience: quiz.audience,
        quizComplete: true,
        ctaVersion: "v1",
        quizVariant: quiz.id,
        splitSide,
        arm: readStoredArm(quiz.angle, quiz.audience) ?? "",
        outcome,
        smsConsent: contact.consentSmsEmail,
        eventId,
        attribution,
        pagePath: window.location.pathname,
      }),
    });
    const delivery = (await posted.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!posted.ok || !delivery?.ok) {
      setPending(false);
      setFormError(delivery?.error || "We couldn't send that just now. Please try again.");
      return;
    }
    void trackQuizComplete();
    void trackLead({
      email: contact.email,
      phone: contact.phone,
      firstName: contact.firstName,
      eventId,
      contentName: `${quiz.angle}-${quiz.audience}`,
    });
    leaving.current = true;
    writeSaved(quiz, { answers, contact, outcome, submitted: true });
    window.setTimeout(() => {
      window.location.assign(quiz.resultPath);
    }, 200);
  }

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-5" aria-busy="true">
        <div className="h-7 w-3/4 rounded bg-sand" />
        <div className="mt-4 h-10 w-full rounded-2xl bg-paper" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-10 pt-4">
      {step === 0 ? (
        <div>
          <h1 className="font-serif text-[1.85rem] leading-[1.08] tracking-[-0.02em] text-ink">{hook.title}</h1>
          <p className="mt-1.5 text-sm text-muted">{hook.note}</p>
          <div className="mt-3 flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="40px"
                className="object-cover"
                style={{ objectPosition: portrait.objectPosition }}
                priority
              />
            </div>
            <p className="text-sm font-medium text-ink">Liz Suarez</p>
          </div>
        </div>
      ) : null}

      <div className={step === 0 ? "mt-4" : ""}>
        <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">{quiz.eyebrow}</p>
          <p>{onContact ? "Last step" : `Question ${progress} of ${total}`}</p>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total + 1}
          aria-valuenow={progress}
          aria-label="Quiz progress"
        >
          <div className="h-full rounded-full bg-sage" style={{ width: `${(progress / (total + 1)) * 100}%` }} />
        </div>
      </div>

      {returnVisit && onContact ? (
        <p className="mt-4 text-center text-sm text-muted">
          Your result is saved on this device.{" "}
          <Link href={quiz.resultPath} className="font-medium text-sage underline-offset-4 hover:underline">
            View it
          </Link>
        </p>
      ) : null}

      {question ? (
        <div className="mt-4">
          <div className="mb-3 h-5">
            {step > 0 ? (
              <button type="button" onClick={() => setStep((current) => current - 1)} className="text-sm font-medium text-sage">
                Back
              </button>
            ) : null}
          </div>
          <h2 className="font-serif text-[1.55rem] leading-tight tracking-[-0.02em]">{question.prompt}</h2>
          <div className="mt-3 grid gap-2" role="group" aria-label={question.prompt}>
            {question.options.map((option) => {
              const selected = answers[question.id] === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  data-testid="energy-option"
                  aria-pressed={selected}
                  onClick={() => choose(option.id)}
                  className={cn(
                    "flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-base leading-snug",
                    selected ? "border-sage bg-mist text-sage-deep" : "border-line bg-paper text-ink",
                  )}
                >
                  <span>{option.label}</span>
                  <span
                    className={cn(
                      "h-5 w-5 shrink-0 rounded-full border",
                      selected ? "border-sage bg-sage" : "border-line bg-paper",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {onContact ? (
        <form onSubmit={onSubmit} className="mt-4" data-testid="energy-contact" noValidate>
          <button type="button" onClick={() => setStep(total - 1)} className="text-sm font-medium text-sage">
            Back
          </button>
          <h2 className="mt-3 font-serif text-[1.85rem] leading-tight tracking-[-0.02em]">Your result is ready</h2>
          <p className="mt-2 text-base leading-snug text-muted">
            {followUpDirectContactStepLine()}
          </p>
          <div className="mt-5 grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="energy-name">First name</Label>
              <Input
                id="energy-name"
                name="firstName"
                autoComplete="given-name"
                value={contact.firstName}
                aria-invalid={Boolean(fieldErrors.firstName)}
                onChange={(event) => setContact((prev) => ({ ...prev, firstName: event.target.value }))}
              />
              {fieldErrors.firstName ? (
                <p role="alert" className="text-sm text-danger">
                  {fieldErrors.firstName}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="energy-email">Email</Label>
              <Input
                id="energy-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={contact.email}
                aria-invalid={Boolean(fieldErrors.email)}
                onChange={(event) => setContact((prev) => ({ ...prev, email: event.target.value }))}
              />
              {fieldErrors.email ? (
                <p role="alert" className="text-sm text-danger">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="energy-phone">Phone</Label>
              <Input
                id="energy-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(561) 555-0100"
                value={contact.phone}
                aria-invalid={Boolean(fieldErrors.phone)}
                onChange={(event) => setContact((prev) => ({ ...prev, phone: event.target.value }))}
              />
              {fieldErrors.phone ? (
                <p role="alert" className="text-sm text-danger">
                  {fieldErrors.phone}
                </p>
              ) : null}
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-4">
              <Checkbox
                id="energy-sms"
                checked={contact.consentSmsEmail}
                onCheckedChange={(checked) =>
                  setContact((prev) => ({ ...prev, consentSmsEmail: checked === true }))
                }
              />
              <Label htmlFor="energy-sms" className="text-sm font-normal leading-relaxed text-muted">
                {site.consent}
              </Label>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Your details go to the practice so we can follow up about your consult. They aren't sent to advertising
              platforms.{" "}
              <Link href="/privacy" className="font-medium text-sage underline-offset-4 hover:underline">
                Privacy policy
              </Link>
            </p>
          </div>
          {formError ? (
            <p role="alert" className="mt-4 text-sm text-danger">
              {formError}
            </p>
          ) : null}
          <Button type="submit" size="lg" className="mt-5 w-full sm:w-fit" disabled={pending}>
            {pending ? "Sending…" : "Show my result"}
          </Button>
        </form>
      ) : null}
    </div>
  );
}
