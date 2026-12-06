import assert from "node:assert/strict";
import test from "node:test";
import { consultPaymentUrl } from "./consult-payment";
import { landingCtaHref, testArms } from "./test-arms";

test("landing buttons stay on the quiz until the pay flag is on", () => {
  assert.equal(testArms.funnelPayToBook, false);
  assert.equal(testArms.quizPayToBook, false);
  const quiz = "/energy/quiz?angle=energy&audience=women";
  const book = "/book?angle=energy&audience=women&variant=pay";
  assert.equal(landingCtaHref(quiz, book, false), quiz);
  assert.equal(landingCtaHref(quiz, book, true), book);
});

test("the payment link stays empty until the provider URL is set", () => {
  const previous = process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL;
  delete process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL;
  assert.equal(consultPaymentUrl("evt-1"), null);
  process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL = "https://buy.stripe.com/test_link";
  const url = new URL(consultPaymentUrl("evt-1") ?? "");
  assert.equal(url.searchParams.get("client_reference_id"), "evt-1");
  if (previous === undefined) delete process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL;
  else process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL = previous;
});
