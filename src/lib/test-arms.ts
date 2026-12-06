/**
 * Nothing here is live. Leave every flag false until a split is turned on.
 * Arm A: quiz result buttons open pay-to-book.
 * Arm B: energy and weight-loss landing buttons open pay-to-book.
 * Router: /go/* sends a third of traffic to each arm. Inactive visits go to the current funnel.
 */
export const testArms = {
  quizPayToBook: false,
  funnelPayToBook: false,
  routerActive: false,
} as const;

export function landingCtaHref(quizHref: string, bookHref: string, payToBook: boolean) {
  return payToBook ? bookHref : quizHref;
}
