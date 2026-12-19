import { energyQuiz } from "@/config/energy";
import { weightLossQuiz } from "@/config/weight-loss";
import type { QuizConfig } from "@/lib/content";
import { selectedOptions } from "@/lib/quiz";

/**
 * Quiz answers, kept apart from the lead.
 *
 * The quiz posts its answers to /api/lead alongside the contact. The route
 * reads them here, before stripHealthFields removes them from the lead, and
 * turns them into readable question and answer lines.
 *
 * The lines are only handed to saveQuizAnswers, which is a no-op until a
 * destination is chosen. They are never added to the GoHighLevel contact,
 * the Meta pixel or Conversions API payload, or GA4.
 */

const quizzes: Record<string, QuizConfig> = {
  energy: energyQuiz,
  "weight-loss": weightLossQuiz,
};

export type QuizAnswerLine = {
  id: string;
  question: string;
  answer: string;
};

export type QuizAnswerRecord = {
  funnel: "energy" | "weight-loss";
  audience: string;
  lines: QuizAnswerLine[];
  /** One line per question, "Question: Answer", ready for a note or a text field. */
  text: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readAnswer(value: unknown): string | string[] | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) return value;
  return undefined;
}

/** Returns null when the body has no answers or they do not match the quiz. */
export function readQuizAnswers(body: unknown): QuizAnswerRecord | null {
  if (!isRecord(body) || !isRecord(body.answers)) return null;
  const funnelRaw = typeof body.funnel === "string" ? body.funnel : typeof body.angle === "string" ? body.angle : "";
  const config = quizzes[funnelRaw];
  if (!config) return null;

  const lines: QuizAnswerLine[] = [];
  for (const question of config.questions) {
    const selected = selectedOptions(question, readAnswer(body.answers[question.id]));
    if (!selected) return null;
    if (selected.some((option) => option.stops)) return null;
    if (selected.some((option) => option.exclusive) && selected.length > 1) return null;
    lines.push({
      id: question.id,
      question: question.prompt,
      answer: selected.map((option) => option.label).join(", "),
    });
  }
  // Reject unknown question ids so stray health text cannot ride along.
  const known = new Set(config.questions.map((question) => question.id as string));
  // quiz_can_travel was removed on 19 Dec 2026. A quiz opened before then can still
  // send it from the browser, so ignore that one retired id instead of rejecting.
  if (Object.keys(body.answers).some((key) => !known.has(key) && key !== "quiz_can_travel")) return null;

  const audience = typeof body.audience === "string" ? body.audience.slice(0, 20) : "";
  return {
    funnel: config.id as "energy" | "weight-loss",
    audience,
    lines,
    text: lines.map((line) => `${line.question}: ${line.answer}`).join("\n"),
  };
}

/**
 * Destination for quiz answers. Intentionally does nothing yet: the CRM or
 * form destination has not been chosen. Wire the chosen destination here.
 */
export async function saveQuizAnswers(record: QuizAnswerRecord, contactId: string | null): Promise<void> {
  void record;
  void contactId;
  return;
}
