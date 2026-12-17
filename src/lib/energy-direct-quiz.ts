/**
 * Energy women quiz, kept as the original route's public API.
 * The shared engine lives in direct-quiz.ts. Other audiences live in direct-quizzes.ts.
 */
import { energyWomenQuiz } from "@/lib/direct-quizzes";
import {
  pickDirectOutcome,
  quizHook,
  quizLizIntro,
  quizResultFacts,
  quizResultFaqs,
  quizResultSteps,
  quizTypeLine,
  scoreDirectQuiz,
  quizFollowUpLine,
  quizInClinicLine,
  quizWhyBook,
  quizBookCta,
  quizPractitionerName,
} from "@/lib/direct-quiz";

export const energyQuizExperiment = energyWomenQuiz.experiment;
export const energyOutcomeOrder = energyWomenQuiz.outcomes.map((outcome) => outcome.id);
export type EnergyOutcomeId = (typeof energyWomenQuiz.outcomes)[number]["id"];
export const energyOutcomeIds = energyOutcomeOrder;
export const energyQuizQuestions = energyWomenQuiz.questions;
export const energyResultFacts = quizResultFacts;
export const energyInClinicLine = quizInClinicLine;
export const energyWhyBook = quizWhyBook;
export const energyBookCta = quizBookCta;
export const energyPractitionerName = quizPractitionerName;
export const energyQuizDefaultHook = energyWomenQuiz.defaultHook;

export function energyTypeLine(firstName: string) {
  return quizTypeLine(energyWomenQuiz.typeLead, firstName);
}

export function energyLizIntro() {
  return quizLizIntro();
}

export function energyResultFaqs() {
  return quizResultFaqs();
}

export function energyQuizHook(value: string | null | undefined) {
  return quizHook(energyWomenQuiz, value);
}

export function pickEnergyOutcome(scores: Record<EnergyOutcomeId, number>): EnergyOutcomeId | null {
  return pickDirectOutcome(energyWomenQuiz, scores) as EnergyOutcomeId | null;
}

export function scoreEnergyQuiz(answers: Record<string, string | undefined>): EnergyOutcomeId | null {
  return scoreDirectQuiz(energyWomenQuiz, answers) as EnergyOutcomeId | null;
}

export function isEnergyOutcomeId(value: string): value is EnergyOutcomeId {
  return (energyOutcomeIds as readonly string[]).includes(value);
}

export function visibleEnergyResultText() {
  return [
    energyPractitionerName,
    energyBookCta,
    energyWhyBook,
    energyInClinicLine,
    quizFollowUpLine(),
    energyLizIntro(),
    ...quizResultSteps.map((step) => step.title),
    ...energyResultFaqs().flatMap((item) => [item.question, item.answer]),
    ...energyWomenQuiz.outcomes.flatMap((outcome) => [outcome.name, ...outcome.insights]),
  ].join("\n");
}
