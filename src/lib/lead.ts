import type { QuizConfig, QuizQuestion, VariantId } from "@/lib/content";
import { questionById, selectedOptions } from "@/lib/quiz";

export type ContactInput = {
  firstName: string;
  email: string;
  phone: string;
  consentSmsEmail: boolean;
};

export type LeadInput = {
  funnel: QuizConfig["id"];
  variant?: VariantId;
  angle?: string;
  answers: Record<string, string | string[]>;
  contact: ContactInput;
};

const FIELD_IDS: QuizQuestion["id"][] = [
  "quiz_age_confirmed",
  "quiz_duration",
  "quiz_tried_self",
  "quiz_help_so_far",
  "quiz_goal",
  "quiz_can_travel",
];

export function validateContact(contact: Partial<ContactInput> | null | undefined) {
  const errors: Partial<Record<keyof ContactInput, string>> = {};
  const name = contact?.firstName?.trim() ?? "";
  if (name.length < 1 || name.length > 60 || !/[\p{L}]/u.test(name)) {
    errors.firstName = "Add your first name.";
  }
  const email = contact?.email?.trim() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    errors.email = "Enter a valid email.";
  }
  const digits = (contact?.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Enter a phone number, including area code.";
  }
  return errors;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readAnswer(value: unknown): string | string[] | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value;
  }
  return undefined;
}

export function buildGhlPayload(
  config: QuizConfig,
  input: unknown,
): { ok: true; payload: Record<string, string> } | { ok: false; error: string } {
  if (!isRecord(input)) return { ok: false, error: "invalid" };
  if (input.funnel !== config.id) return { ok: false, error: "invalid" };
  if (!isRecord(input.answers) || !isRecord(input.contact)) {
    return { ok: false, error: "invalid" };
  }

  const contact: ContactInput = {
    firstName: String(input.contact.firstName ?? ""),
    email: String(input.contact.email ?? ""),
    phone: String(input.contact.phone ?? ""),
    consentSmsEmail: input.contact.consentSmsEmail === true,
  };
  if (Object.keys(validateContact(contact)).length > 0) {
    return { ok: false, error: "invalid" };
  }

  const variant = input.variant ?? "neutral";
  if (variant !== "women" && variant !== "men" && variant !== "neutral") {
    return { ok: false, error: "invalid" };
  }

  const allowedAngles = new Set([
    "energy",
    "weight-loss",
    "dismissed",
    "brain-fog",
    "clothes-not-fitting",
  ]);
  const requestedAngle = typeof input.angle === "string" ? input.angle : "";
  const angle = allowedAngles.has(requestedAngle) ? requestedAngle : config.id;

  const payload: Record<string, string> = {
    first_name: contact.firstName.trim(),
    email: contact.email.trim().toLowerCase(),
    phone: contact.phone.trim(),
    consent_sms_email: contact.consentSmsEmail ? "yes" : "no",
    quiz_funnel: config.id,
    quiz_variant: variant,
    quiz_audience: variant,
    quiz_angle: angle,
  };

  for (const id of FIELD_IDS) {
    const question = questionById(config, id);
    if (!question) continue;
    const selected = selectedOptions(question, readAnswer(input.answers[id]));
    if (!selected) return { ok: false, error: "invalid" };
    if (selected.some((option) => option.stops)) return { ok: false, error: "stopped" };
    if (selected.some((option) => option.exclusive) && selected.length > 1) {
      return { ok: false, error: "invalid" };
    }
    payload[id] = selected.map((option) => option.label).join(", ");
  }

  for (const question of config.questions) {
    if (!(question.id in payload)) return { ok: false, error: "invalid" };
  }

  return { ok: true, payload };
}
