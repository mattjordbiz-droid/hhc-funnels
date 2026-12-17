import { followUpResultLine } from "@/config/follow-up";

/**
 * Shared direct-quiz engine. Splits stay inactive: nothing here redirects a live funnel.
 * `assignQuizSplit` is the 50/50 option for later. Pages do not call it.
 */
export const quizResultFacts = {
  /** Liz confirmed the consult length. */
  showConsultLength: true,
  /** Still unconfirmed. */
  showCredit: true,
  showOversight: false,
  consultLength: "Plan on about an hour.",
  credit: "Your $150 goes toward any treatment or bloodwork if you move ahead.",
  oversight: "Plans are built under physician oversight.",
} as const;

export const quizResultSteps = [
  { title: "Book your $150 virtual consult" },
  { title: "Talk one on one with Liz by video" },
  { title: "Leave with a personal next step" },
] as const;

export const quizFollowUpLine = followUpResultLine;
export const quizInClinicLine = "In-clinic care is in Boca Raton if you move ahead.";
export const quizWhyBook = "Every consult is one on one with Liz.";
export const quizBookCta = "Book my consult with Liz";
export const quizPractitionerName = "Liz Suarez";

export type QuizBadge = "sun" | "moon" | "sprout";
export type QuizSplitSide = "page" | "quiz";

export type DirectQuizOption = {
  id: string;
  label: string;
  points: Partial<Record<string, number>>;
};

export type DirectQuizQuestion = {
  id: string;
  prompt: string;
  options: readonly DirectQuizOption[];
};

export type DirectQuizOutcome = {
  id: string;
  name: string;
  badge: QuizBadge;
  insights: readonly [string, string, string];
};

export type DirectQuizHook = {
  id: string;
  title: string;
  note: string;
};

export type DirectQuizExperiment = {
  id: string;
  /** Leave false. No page redirects while this is false. */
  active: boolean;
  split: "50/50";
  controlPath: string;
  challengerPath: string;
  /** Headline alternate, for example ?hook=steady. */
  hookParam: "hook";
  /** Future split side, for example ?variant=quiz. Passed through to the lead. */
  variantParam: "variant";
};

export type DirectQuiz = {
  id: "energy-women" | "energy-men" | "weight-loss-women" | "weight-loss-men";
  angle: "energy" | "weight-loss";
  audience: "women" | "men";
  path: string;
  resultPath: string;
  eyebrow: string;
  /** Lowercase lead-in: "your energy reset type is". */
  typeLead: string;
  defaultHook: string;
  hooks: Record<string, DirectQuizHook>;
  questions: readonly DirectQuizQuestion[];
  outcomes: readonly DirectQuizOutcome[];
  experiment: DirectQuizExperiment;
};

export function quizTypeLine(leadIn: string, firstName: string) {
  const name = firstName.trim();
  return name ? `${name}, ${leadIn}` : leadIn.charAt(0).toUpperCase() + leadIn.slice(1);
}

export function quizHook(quiz: DirectQuiz, value: string | null | undefined) {
  if (value && value in quiz.hooks) return quiz.hooks[value]!;
  return quiz.hooks[quiz.defaultHook]!;
}

export function quizLizIntro() {
  const base =
    "Liz Suarez leads your consult, one on one by video. She'll talk through your routine, your history, and what you want from here.";
  return quizResultFacts.showOversight ? `${base} ${quizResultFacts.oversight}` : base;
}

export function quizResultFaqs() {
  const virtual =
    "Yes. You meet Liz one on one by video. If you move ahead, in-clinic care is in Boca Raton.";
  const cost = quizResultFacts.showCredit
    ? `The consult is $150 and virtual. ${quizResultFacts.credit}`
    : "The consult is $150.";
  const visit = quizResultFacts.showConsultLength ? `${virtual} ${quizResultFacts.consultLength}` : virtual;
  return [
    { question: "Is the consult virtual?", answer: visit },
    { question: "What does it cost?", answer: cost },
    {
      question: "What happens after?",
      answer: "You leave with a personal next step. If you move ahead, care is in-clinic in Boca Raton.",
    },
  ] as const;
}

export function tallyDirectQuiz(quiz: DirectQuiz, answers: Record<string, string | undefined>) {
  const scores: Record<string, number> = {};
  for (const outcome of quiz.outcomes) scores[outcome.id] = 0;
  for (const question of quiz.questions) {
    const option = question.options.find((item) => item.id === answers[question.id]);
    if (!option) return null;
    for (const outcome of quiz.outcomes) scores[outcome.id] = (scores[outcome.id] ?? 0) + (option.points[outcome.id] ?? 0);
  }
  return scores;
}

/** Highest score wins. A tie keeps the earlier outcome in `quiz.outcomes`. */
export function pickDirectOutcome(quiz: DirectQuiz, scores: Record<string, number>) {
  let best: string | null = null;
  let bestScore = 0;
  for (const outcome of quiz.outcomes) {
    const score = scores[outcome.id] ?? 0;
    if (score > bestScore) {
      best = outcome.id;
      bestScore = score;
    }
  }
  return best;
}

export function scoreDirectQuiz(quiz: DirectQuiz, answers: Record<string, string | undefined>) {
  const scores = tallyDirectQuiz(quiz, answers);
  if (!scores) return null;
  return pickDirectOutcome(quiz, scores);
}

/** Pure 50/50. Returns null while the experiment is inactive, so nothing is routed. */
export function assignQuizSplit(experiment: { active: boolean }, randomValue: number): QuizSplitSide | null {
  if (!experiment.active) return null;
  return quizSplitSide(randomValue);
}

export function quizSplitSide(randomValue: number): QuizSplitSide {
  return randomValue < 0.5 ? "page" : "quiz";
}

export function isQuizSplitSide(value: string): value is QuizSplitSide {
  return value === "page" || value === "quiz";
}

export function quizCopyBlob(quiz: DirectQuiz) {
  return [
    ...Object.values(quiz.hooks).flatMap((hook) => [hook.title, hook.note]),
    ...quiz.questions.flatMap((question) => [question.prompt, ...question.options.map((option) => option.label)]),
    ...quiz.outcomes.flatMap((outcome) => [outcome.name, ...outcome.insights]),
    quizTypeLine(quiz.typeLead, "Sam"),
  ].join("\n");
}
