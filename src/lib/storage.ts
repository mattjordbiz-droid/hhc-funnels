export type ContactDraft = {
  firstName: string;
  email: string;
  phone: string;
  consentSmsEmail: boolean;
};

export type QuizDraft = {
  answers: Record<string, string | string[]>;
  contact: ContactDraft;
  submitted: boolean;
  stopped: boolean;
};

const draftKey = (funnel: string) => `yhhc.quiz.v1.${funnel}`;
const variantKey = (funnel: string) => `yhhc.variant.${funnel}`;
const angleKey = (funnel: string) => `yhhc.angle.${funnel}`;

const angles = new Set(["energy", "weight-loss", "dismissed", "brain-fog", "clothes-not-fitting"]);
export const leadEventKey = "yhhc.fired.lead";
export const scheduleEventKey = "yhhc.fired.schedule";

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function isDraft(value: unknown): value is QuizDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as QuizDraft;
  return (
    typeof draft.answers === "object" &&
    draft.answers !== null &&
    typeof draft.contact === "object" &&
    draft.contact !== null &&
    typeof draft.submitted === "boolean"
  );
}

export function loadDraft(funnel: string): QuizDraft | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(draftKey(funnel));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isDraft(parsed)) return null;
    return { ...parsed, stopped: parsed.stopped === true };
  } catch {
    return null;
  }
}

export function saveDraft(funnel: string, draft: QuizDraft) {
  const store = storage();
  if (!store) return;
  try {
    store.setItem(draftKey(funnel), JSON.stringify(draft));
  } catch {
    /* Private mode or a full store. The check can still continue in memory. */
  }
}

export function consumeEventSlot(key: string): boolean {
  const store = storage();
  if (!store) return true;
  try {
    if (store.getItem(key) === "1") return false;
    store.setItem(key, "1");
    return true;
  } catch {
    return true;
  }
}

export function saveVariant(funnel: string, variant: string) {
  if (variant !== "women" && variant !== "men" && variant !== "neutral") return;
  const store = storage();
  if (!store) return;
  try {
    store.setItem(variantKey(funnel), variant);
  } catch {
    /* The check can still be submitted as neutral. */
  }
}

export function saveAngle(funnel: string, angle: string) {
  if (!angles.has(angle)) return;
  const store = storage();
  if (!store) return;
  try {
    store.setItem(angleKey(funnel), angle);
  } catch {
    /* The check can still be submitted with the funnel name. */
  }
}

export function loadAngle(funnel: string): string | null {
  const store = storage();
  if (!store) return null;
  try {
    const value = store.getItem(angleKey(funnel));
    if (value && angles.has(value)) return value;
  } catch {
    /* Fall through. */
  }
  return null;
}

export function loadVariant(funnel: string): "women" | "men" | "neutral" {
  const store = storage();
  if (!store) return "neutral";
  try {
    const value = store.getItem(variantKey(funnel));
    if (value === "women" || value === "men" || value === "neutral") return value;
  } catch {
    /* Fall through. */
  }
  return "neutral";
}

export function clearEventSlot(key: string) {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(key);
  } catch {
    /* ignore */
  }
}
