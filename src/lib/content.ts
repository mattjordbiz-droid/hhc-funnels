export type QuizOption = {
  value: string;
  /** Label stored in GoHighLevel and shown on the button. */
  label: string;
  /** Grammatical phrase used in the result summary. */
  summary: string;
  /** Selecting this clears every other choice. */
  exclusive?: boolean;
  /** Ends the check. Nothing is submitted. */
  stops?: boolean;
};

export type QuizFieldId =
  | "quiz_age_confirmed"
  | "quiz_duration"
  | "quiz_tried_self"
  | "quiz_help_so_far"
  | "quiz_goal"
  | "quiz_can_travel";

export type QuizQuestion = {
  id: QuizFieldId;
  prompt: string;
  hint?: string;
  type: "single" | "multi";
  options: QuizOption[];
};

export type QuizConfig = {
  id: "energy" | "weight-loss";
  landingPath: "/energy" | "/weight-loss";
  quizPath: "/energy/quiz" | "/weight-loss/quiz";
  resultPath: "/energy/result" | "/weight-loss/result";
  /** "You've … for {duration}." */
  durationLead: string;
  questions: QuizQuestion[];
};

export type VariantId = "women" | "men" | "neutral";

export type AngleId =
  | "energy"
  | "weight-loss"
  | "dismissed"
  | "brain-fog"
  | "clothes-not-fitting";

export type Faq = { question: string; answer: string };

export type ImageSlot = {
  id: string;
  kind: "video" | "photo";
  /** Visible placeholder label. Not a photo of a real patient. */
  label: string;
};

export type TestimonialSlot = {
  id: string;
  /** Order label only. Not a quote and not a person's name. */
  slotLabel: string;
};

/** Shared across women, men, and the gender-neutral page. */
export type LandingBase = {
  id: "energy" | "weight-loss";
  quizPath: "/energy/quiz" | "/weight-loss/quiz";
  reframe: { title: string; paragraphs: string[] };
  different: { lede: string; points: { title: string; body: string }[] };
  steps: { title: string; body: string }[];
  visit: { title: string; body: string };
  finalCta: { title: string; body: string };
  faqs: Faq[];
};

/** What changes between ad audiences. Edit these objects, not the layout. */
export type LandingVariant = {
  id: VariantId;
  path: string;
  meta: { title: string; description: string };
  /** Which ad angle this page belongs to. Sent to the clinic, not to ad platforms. */
  angle: AngleId;
  eyebrow: string;
  title: string;
  sub: string;
  notice?: string;
  reframe?: { title: string; paragraphs: string[] };
  finalCta?: { title: string; body: string };
  extraFaqs?: Faq[];
  /** Replaces a shared FAQ on this page only, matched by question. */
  faqOverrides?: Faq[];
  /** Drops a shared FAQ on this page only. */
  omitFaqs?: string[];
  different?: LandingBase["different"];
  /** Replaces How it works bodies on this page only, by step index. */
  stepBodies?: readonly string[];
  situationIntro: string;
  situations: string[];
  /** Hero photograph. Keys live on the brand theme. */
  heroPhoto: "waitingRoom" | "withWoman" | "withMan" | "withPatient" | "clinic";
  /** Supporting photograph in How it works. */
  carePhoto: "waitingRoom" | "withWoman" | "withMan" | "withPatient" | "clinic";
  images: ImageSlot[];
  testimonials: TestimonialSlot[];
};
