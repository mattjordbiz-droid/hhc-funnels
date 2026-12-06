"use server";

import { energyQuiz } from "@/config/energy";
import { weightLossQuiz } from "@/config/weight-loss";
import { buildGhlPayload } from "@/lib/lead";
import type { QuizConfig } from "@/lib/content";

const quizzes: Record<string, QuizConfig> = {
  energy: energyQuiz,
  "weight-loss": weightLossQuiz,
};

export async function submitQuizLead(
  input: unknown,
): Promise<{ ok: true; delivered: boolean } | { ok: false; error: string }> {
  const funnel =
    input && typeof input === "object" && "funnel" in input ? String(input.funnel) : "";
  const config = quizzes[funnel];
  if (!config) return { ok: false, error: "Please check your details and try again." };

  const built = buildGhlPayload(config, input);
  if (!built.ok) return { ok: false, error: "Please check your details and try again." };

  // Health answers stay on this server. Delivery of name, email, and phone is /api/lead.
  return { ok: true, delivered: false };
}
