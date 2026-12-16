"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitQuizLead } from "@/app/actions/submit-lead";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/config/site";
import type { QuizConfig, QuizQuestion } from "@/lib/content";
import { idealCtaVersion } from "@/lib/ideal-cta";
import { validateContact, type ContactInput } from "@/lib/lead";
import { currentAttribution, trackLead, trackQuizComplete, trackQuizStart } from "@/lib/marketing";
import { toggleMulti } from "@/lib/quiz";
import { clearEventSlot, leadEventKey, loadAngle, loadDraft, loadVariant, saveAngle, saveDraft, saveVariant } from "@/lib/storage";
import { cn } from "@/lib/utils";

const emptyContact: ContactInput = {
  firstName: "",
  email: "",
  phone: "",
  consentSmsEmail: false,
};

type Step = { kind: "question"; index: number } | { kind: "contact" } | { kind: "stopped" };

export function QuizFlow({ quiz }: { quiz: QuizConfig }) {
  const router = useRouter();
  const timer = useRef<number | null>(null);
  const lock = useRef(false);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<Step>({ kind: "question", index: 0 });
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [contact, setContact] = useState<ContactInput>(emptyContact);
  const [submitted, setSubmitted] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const frame = window.setTimeout(() => {
      const draft = loadDraft(quiz.id);
      if (draft) {
        setAnswers(draft.answers);
        setContact({
          ...emptyContact,
          ...draft.contact,
          consentSmsEmail: draft.contact.consentSmsEmail === true,
        });
        setSubmitted(draft.submitted);
        setStopped(draft.stopped);
        if (draft.stopped) setStep({ kind: "stopped" });
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(frame);
  }, [quiz.id]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const audience = params.get("audience");
    const angle = params.get("angle");
    if (audience === "women" || audience === "men" || audience === "neutral") {
      saveVariant(quiz.id, audience);
    }
    if (angle) saveAngle(quiz.id, angle);
  }, [quiz.id]);

  useEffect(() => {
    if (!ready) return;
    saveDraft(quiz.id, { answers, contact, submitted, stopped });
  }, [answers, contact, quiz.id, ready, stopped, submitted]);

  useEffect(() => {
    if (!ready || stopped) return;
    trackQuizStart();
  }, [ready, stopped]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  if (!ready) {
    return (
      <div className="mx-auto min-h-[70vh] w-full max-w-xl px-5 py-10 sm:px-8" aria-busy="true">
        <div className="h-1.5 w-full rounded-full bg-sand" />
        <div className="mt-10 h-12 w-4/5 rounded-xl bg-sand" />
        <div className="mt-8 space-y-3">
          <div className="h-14 rounded-2xl bg-paper" />
          <div className="h-14 rounded-2xl bg-paper" />
          <div className="h-14 rounded-2xl bg-paper" />
        </div>
      </div>
    );
  }

  const total = quiz.questions.length + 1;
  const current =
    step.kind === "contact" ? total : step.kind === "question" ? step.index + 1 : 1;
  const question = step.kind === "question" ? quiz.questions[step.index] : null;

  function goForward(fromIndex: number) {
    const next = fromIndex + 1;
    if (next >= quiz.questions.length) setStep({ kind: "contact" });
    else setStep({ kind: "question", index: next });
    lock.current = false;
  }

  function chooseSingle(item: QuizQuestion, value: string) {
    if (lock.current) return;
    const option = item.options.find((choice) => choice.value === value);
    if (!option) return;
    lock.current = true;
    setFormError(null);
    setAnswers((prev) => ({ ...prev, [item.id]: value }));
    if (option.stops) {
      setStopped(true);
      setStep({ kind: "stopped" });
      lock.current = false;
      return;
    }
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const index = step.kind === "question" ? step.index : 0;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => goForward(index), reduce ? 0 : 160);
  }

  function chooseMulti(item: QuizQuestion, value: string) {
    setFormError(null);
    setAnswers((prev) => {
      const current = Array.isArray(prev[item.id]) ? (prev[item.id] as string[]) : [];
      return { ...prev, [item.id]: toggleMulti(current, value, item.options) };
    });
  }

  function continueMulti(item: QuizQuestion) {
    const selected = answers[item.id];
    if (!Array.isArray(selected) || selected.length === 0) {
      setFormError("Choose at least one.");
      return;
    }
    setFormError(null);
    if (step.kind === "question") goForward(step.index);
  }

  function goBack() {
    setFormError(null);
    if (step.kind === "contact") {
      setStep({ kind: "question", index: quiz.questions.length - 1 });
      return;
    }
    if (step.kind === "question" && step.index > 0) {
      setStep({ kind: "question", index: step.index - 1 });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateContact(contact);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setPending(true);
    setFormError(null);
    const result = await submitQuizLead({
      funnel: quiz.id,
      variant: loadVariant(quiz.id),
      angle: loadAngle(quiz.id) ?? undefined,
      answers,
      contact,
    });
    if (!result.ok) {
      setPending(false);
      setFormError(result.error);
      return;
    }
    const eventId = crypto.randomUUID();
    const audience = loadVariant(quiz.id);
    const posted = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: contact.firstName,
        lastName: "",
        email: contact.email,
        phone: contact.phone,
        angle: loadAngle(quiz.id) ?? quiz.id,
        audience,
        quizComplete: true,
        ctaVersion: idealCtaVersion,
        funnel: quiz.id,
        answers,
        eventId,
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
    void trackQuizComplete();
    void trackLead({
      email: contact.email,
      phone: contact.phone,
      firstName: contact.firstName,
      eventId,
      contentName: `${loadAngle(quiz.id) ?? quiz.id}-${audience}`,
    });
    setPending(false);
    setSubmitted(true);
    saveDraft(quiz.id, { answers, contact, submitted: true, stopped: false });
    clearEventSlot(leadEventKey);
    router.push(quiz.resultPath);
  }

  return (
    <div className="mx-auto w-full max-w-xl px-5 py-8 sm:px-8 md:py-14">
      {step.kind !== "stopped" ? (
        <div className="mb-8">
          <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
              {quiz.id === "energy" ? "Energy" : "Weight"}
            </p>
            <p>{step.kind === "contact" ? "Last step" : `Question ${current} of ${quiz.questions.length}`}</p>
          </div>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={current}
            aria-label="Check progress"
          >
            <div
              className="h-full rounded-full bg-sage transition-[width] duration-300"
              style={{ width: `${(current / total) * 100}%` }}
            />
          </div>
        </div>
      ) : null}

      {submitted && step.kind !== "stopped" ? (
        <p className="mb-6 text-center text-sm text-muted">
          You already finished this check.{" "}
          <Link href={quiz.resultPath} className="font-medium text-sage underline-offset-4 hover:underline">
            View your result
          </Link>
        </p>
      ) : null}

      {step.kind === "stopped" ? (
        <div data-testid="age-stop" className="min-h-[28rem]">
          <h1 className="font-serif text-4xl leading-tight tracking-[-0.02em]">
            We can&apos;t continue this check
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            This consult is for adults 18 and older. If you&apos;re under 18, a parent or guardian and your own clinician are the right people to talk with. We won&apos;t take your details or go further.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild className="w-full sm:mx-0 sm:w-fit">
              <Link href={quiz.landingPath}>Back to the main page</Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full sm:mx-0 sm:w-fit"
              onClick={() => {
                setAnswers((prev) => {
                  const next = { ...prev };
                  delete next.quiz_age_confirmed;
                  return next;
                });
                setStopped(false);
                setStep({ kind: "question", index: 0 });
              }}
            >
              I selected this by mistake
            </Button>
          </div>
        </div>
      ) : null}

      {question ? (
        <div className="min-h-[28rem]">
          <div className="mb-6">
            {step.kind === "question" && step.index === 0 ? (
              <Link href={quiz.landingPath} className="text-sm font-medium text-sage">
                Back
              </Link>
            ) : (
              <button type="button" onClick={goBack} data-testid="quiz-back" className="text-sm font-medium text-sage">
                Back
              </button>
            )}
          </div>
          <div aria-live="polite">
          <h1 className="font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-4xl">
            {question.prompt}
          </h1>
          {question.hint ? <p className="mt-3 text-muted">{question.hint}</p> : null}
          </div>
          <div className="mt-8 grid gap-3" role="group" aria-label={question.prompt}>
            {question.options.map((option) => {
              const raw = answers[question.id];
              const selected = Array.isArray(raw) ? raw.includes(option.value) : raw === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  data-testid="quiz-option"
                  aria-pressed={selected}
                  onClick={() =>
                    question.type === "single"
                      ? chooseSingle(question, option.value)
                      : chooseMulti(question, option.value)
                  }
                  className={cn(
                    "flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-base",
                    selected
                      ? "border-sage bg-mist text-sage-deep"
                      : "border-line bg-paper text-ink hover:border-sage-mid",
                  )}
                >
                  <span>{option.label}</span>
                  <span
                    className={cn(
                      "h-5 w-5 shrink-0 border",
                      question.type === "single" ? "rounded-full" : "rounded-[5px]",
                      selected ? "border-sage bg-sage" : "border-line bg-paper",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          {formError ? (
            <p role="alert" className="mt-4 text-sm text-danger">
              {formError}
            </p>
          ) : null}
          {question.type === "multi" ? (
            <Button type="button" className="mt-6 w-full sm:w-fit" data-testid="quiz-next" onClick={() => continueMulti(question)}>
              Continue
            </Button>
          ) : null}
        </div>
      ) : null}

      {step.kind === "contact" ? (
        <form onSubmit={onSubmit} data-testid="contact-form" className="min-h-[28rem]" noValidate>
          <div className="mb-6">
            <button type="button" onClick={goBack} data-testid="quiz-back" className="text-sm font-medium text-sage">
              Back
            </button>
          </div>
          <div aria-live="polite">
          <h1 className="font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-4xl">
            Where should we reach you?
          </h1>
          <p className="mt-3 leading-relaxed text-muted">
            So we can follow up about your virtual consult. What you share goes to the practice. It isn't sent to advertising platforms.
          </p>
          </div>
          <div className="mt-8 grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="contact-name">First name</Label>
              <Input
                id="contact-name"
                name="firstName"
                autoComplete="given-name"
                value={contact.firstName}
                aria-invalid={Boolean(fieldErrors.firstName)}
                aria-describedby={fieldErrors.firstName ? "contact-name-error" : undefined}
                onChange={(event) => setContact((prev) => ({ ...prev, firstName: event.target.value }))}
              />
              {fieldErrors.firstName ? (
                <p id="contact-name-error" role="alert" className="text-sm text-danger">
                  {fieldErrors.firstName}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={contact.email}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                onChange={(event) => setContact((prev) => ({ ...prev, email: event.target.value }))}
              />
              {fieldErrors.email ? (
                <p id="contact-email-error" role="alert" className="text-sm text-danger">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-phone">Phone</Label>
              <Input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(561) 555-0100"
                value={contact.phone}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                onChange={(event) => setContact((prev) => ({ ...prev, phone: event.target.value }))}
              />
              {fieldErrors.phone ? (
                <p id="contact-phone-error" role="alert" className="text-sm text-danger">
                  {fieldErrors.phone}
                </p>
              ) : null}
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-4">
              <Checkbox
                id="contact-consent"
                checked={contact.consentSmsEmail}
                onCheckedChange={(checked) =>
                  setContact((prev) => ({ ...prev, consentSmsEmail: checked === true }))
                }
              />
              <Label htmlFor="contact-consent" className="text-sm font-normal leading-relaxed text-muted">
                {site.consent}
              </Label>
            </div>
          </div>
          {formError ? (
            <p role="alert" className="mt-4 text-sm text-danger">
              {formError}
            </p>
          ) : null}
          <Button type="submit" className="mt-6 w-full sm:w-fit" size="lg" disabled={pending} data-testid="quiz-submit">
            {pending ? "Sending…" : "See my result"}
          </Button>
        </form>
      ) : null}
    </div>
  );
}
