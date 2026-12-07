import assert from "node:assert/strict";
import test from "node:test";
import { JANE_BOOKING_URL } from "../config/booking";
import { trackBookClick } from "./book-click";
import { consultPaymentUrl } from "./consult-payment";
import { landingCtaHref, testArms } from "./test-arms";

test("the shared jane link is the consult booking url", () => {
  assert.equal(
    JANE_BOOKING_URL,
    "https://yourholistichealthconcierge.janeapp.com/#/staff_member/1/treatment/1",
  );
});

test("book click records the funnel name", () => {
  const dataLayer: unknown[] = [];
  const events: Event[] = [];
  const previous = globalThis.window;
  globalThis.window = {
    dataLayer,
    dispatchEvent(event: Event) {
      events.push(event);
      return true;
    },
  } as unknown as Window & typeof globalThis;
  try {
    trackBookClick("energy-women");
  } finally {
    globalThis.window = previous;
  }
  assert.deepEqual(dataLayer, [{ event: "book_click", funnel: "energy-women" }]);
  assert.equal(events[0]?.type, "book_click");
  assert.deepEqual((events[0] as CustomEvent).detail, { funnel: "energy-women" });
});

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
