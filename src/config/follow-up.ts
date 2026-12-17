/**
 * Who contacts a lead after the quiz.
 *
 * For now Liz makes every call. When the practice adds staff, change
 * `followUpContact` to "a member of our team" and every line below follows.
 */
export const followUpContact: string = "Liz Suarez";

/** The contact name or phrase with its first letter capitalized, for the start of a sentence. */
export function followUpContactStart() {
  return followUpContact.charAt(0).toUpperCase() + followUpContact.slice(1);
}

/** Shown after the quiz, on both result pages. */
export function followUpResultLine() {
  return `${followUpContactStart()} will contact you soon to talk through your answers. Want to pick a time now? You can book your virtual consult below.`;
}

/** Shown on the contact step of the Energy and Weight Loss quiz (/energy/quiz, /weight-loss/quiz). */
export function followUpContactStepLine() {
  return `${followUpContactStart()} will contact you about your answers and your virtual consult. What you share goes to the practice. It isn't sent to advertising platforms.`;
}

/** Shown on the contact step of the reset-type quizzes (/quiz/*). */
export function followUpDirectContactStepLine() {
  return `Add your name and how to reach you. Then we'll show your type, and ${followUpContact} will contact you about your answers.`;
}

/** Step 2 of "How it works" on the landing pages. */
export function followUpLandingStepLine() {
  return `${followUpContactStart()} will contact you to set up your one-on-one video consult.`;
}
