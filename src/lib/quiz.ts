import type { QuizConfig, QuizOption, QuizQuestion } from "@/lib/content";

export type TravelChoice = "yes" | "maybe" | "no";

export function listPhrase(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export function questionById(config: QuizConfig, id: QuizQuestion["id"]) {
  return config.questions.find((question) => question.id === id);
}

export function selectedOptions(
  question: QuizQuestion,
  raw: string | string[] | undefined,
): QuizOption[] | null {
  if (raw == null) return null;
  const values = Array.isArray(raw) ? raw : [raw];
  if (question.type === "single" && values.length !== 1) return null;
  if (values.length === 0) return null;
  const unique = new Set(values);
  if (unique.size !== values.length) return null;
  const options = question.options.filter((option) => unique.has(option.value));
  if (options.length !== values.length) return null;
  return options;
}

export function toggleMulti(
  current: string[],
  value: string,
  options: QuizOption[],
): string[] {
  const option = options.find((item) => item.value === value);
  if (!option) return current;
  if (option.exclusive) {
    return current.length === 1 && current[0] === value ? [] : [value];
  }
  const withoutExclusive = current.filter(
    (item) => !options.find((option) => option.value === item)?.exclusive,
  );
  return withoutExclusive.includes(value)
    ? withoutExclusive.filter((item) => item !== value)
    : [...withoutExclusive, value];
}

export function travelChoice(
  answers: Record<string, string | string[]>,
): TravelChoice | null {
  const raw = answers.quiz_can_travel;
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === "yes" || value === "maybe" || value === "no") return value;
  return null;
}

export function buildSummary(
  config: QuizConfig,
  answers: Record<string, string | string[]>,
  firstName?: string,
): string | null {
  const durationQuestion = questionById(config, "quiz_duration");
  const triedQuestion = questionById(config, "quiz_tried_self");
  const helpQuestion = questionById(config, "quiz_help_so_far");
  const goalQuestion = questionById(config, "quiz_goal");
  if (!durationQuestion || !triedQuestion || !helpQuestion || !goalQuestion) {
    return null;
  }

  const duration = selectedOptions(durationQuestion, answers.quiz_duration);
  const tried = selectedOptions(triedQuestion, answers.quiz_tried_self);
  const help = selectedOptions(helpQuestion, answers.quiz_help_so_far);
  const goal = selectedOptions(goalQuestion, answers.quiz_goal);
  if (!duration || !tried || !help || !goal) return null;

  let lead = config.durationLead.replace("{duration}", duration[0].summary);
  const name = firstName?.trim();
  if (name) lead = lead.replace(/^You've/, `${name}, you've`);

  const triedSentence =
    tried.length === 1 && tried[0].exclusive
      ? "You haven't tried a long list of things on your own yet."
      : `On your own, you've tried ${listPhrase(tried.map((option) => option.summary))}.`;

  const helpSentence =
    help.length === 1 && help[0].exclusive
      ? "You haven't had outside help with this yet."
      : `Along the way you've had ${listPhrase(help.map((option) => option.summary))}.`;

  const goalSentence = `What you most want back is ${goal[0].summary}.`;

  return `${lead} ${triedSentence} ${helpSentence} ${goalSentence}`;
}
