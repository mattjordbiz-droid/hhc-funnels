import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { energyQuiz } from "../config/energy";
import { weightLossQuiz } from "../config/weight-loss";
import { buildGhlPayload } from "./lead";
import { buildSummary, toggleMulti, travelChoice } from "./quiz";
import { isScheduleMessage } from "./schedule";

const energyAnswers = {
  quiz_duration: "few-years",
  quiz_tried_self: ["supplements", "diets"],
  quiz_help_so_far: ["standard-blood-work"],
  quiz_goal: "steady-energy",
  quiz_can_travel: "yes",
};

test("energy summary echoes answers in a warm sentence", () => {
  const summary = buildSummary(energyQuiz, energyAnswers, "Alex");
  assert.equal(
    summary,
    "Alex, you've been feeling drained for a few years. On your own, you've tried diets and supplements. Along the way you've had standard blood work. What you most want back is steady energy all day.",
  );
});

test("empty tries and help get their own sentences", () => {
  const summary = buildSummary(energyQuiz, {
    quiz_duration: "few-months",
    quiz_tried_self: ["nothing-yet"],
    quiz_help_so_far: ["none-yet"],
    quiz_goal: "myself",
    quiz_can_travel: "maybe",
  });
  assert.equal(
    summary,
    "You've been feeling drained for a few months. You haven't tried a long list of things on your own yet. You haven't had outside help with this yet. What you most want back is to feel like yourself again.",
  );
});

test("weight summary and travel choice", () => {
  const answers = {
    quiz_age_confirmed: "18_or_older",
    quiz_duration: "adult-life",
    quiz_tried_self: ["calorie-counting", "apps"],
    quiz_help_so_far: ["dietitian"],
    quiz_goal: "clothes",
    quiz_can_travel: "no",
  };
  assert.equal(travelChoice(answers), "no");
  assert.equal(
    buildSummary(weightLossQuiz, answers, "Sam"),
    "Sam, you've been working on your weight for most of your adult life. On your own, you've tried calorie counting and apps or programs. Along the way you've had a dietitian or nutritionist. What you most want back is clothes that fit again.",
  );
});

test("exclusive choices clear the rest", () => {
  const options = energyQuiz.questions.find((question) => question.id === "quiz_tried_self")!.options;
  assert.deepEqual(toggleMulti(["diets", "fasting"], "nothing-yet", options), ["nothing-yet"]);
  assert.deepEqual(toggleMulti(["nothing-yet"], "workouts", options), ["workouts"]);
  assert.deepEqual(toggleMulti(["diets"], "diets", options), []);
});

test("energy payload uses labels and the documented keys only", () => {
  const built = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    answers: energyAnswers,
    contact: {
      firstName: "Alex",
      email: "Alex@Example.com",
      phone: "(561) 555-0100",
      consentSmsEmail: false,
    },
  });
  assert.equal(built.ok, true);
  if (!built.ok) return;
  assert.deepEqual(Object.keys(built.payload), [
    "first_name",
    "email",
    "phone",
    "consent_sms_email",
    "quiz_funnel",
    "quiz_variant",
    "quiz_audience",
    "quiz_angle",
    "quiz_duration",
    "quiz_tried_self",
    "quiz_help_so_far",
    "quiz_goal",
    "quiz_can_travel",
  ]);
  assert.equal(built.payload.email, "alex@example.com");
  assert.equal(built.payload.consent_sms_email, "no");
  assert.equal(built.payload.quiz_funnel, "energy");
  assert.equal(built.payload.quiz_variant, "neutral");
  assert.equal(built.payload.quiz_audience, "neutral");
  assert.equal(built.payload.quiz_angle, "energy");
  assert.equal(built.payload.quiz_duration, "A few years");
  assert.equal(built.payload.quiz_tried_self, "Diets, Supplements");
  assert.equal(built.payload.quiz_can_travel, "Yes");
  assert.equal("quiz_age_confirmed" in built.payload, false);
});

test("weight payload includes age and rejects anyone under 18", () => {
  const contact = {
    firstName: "Sam",
    email: "sam@example.com",
    phone: "5615550101",
    consentSmsEmail: true,
  };
  const adult = buildGhlPayload(weightLossQuiz, {
    funnel: "weight-loss",
    answers: {
      quiz_age_confirmed: "18_or_older",
      quiz_duration: "few-years",
      quiz_tried_self: ["diets"],
      quiz_help_so_far: ["none-yet"],
      quiz_goal: "energy",
      quiz_can_travel: "yes",
    },
    contact,
  });
  assert.equal(adult.ok, true);
  if (adult.ok) {
    assert.equal(adult.payload.quiz_age_confirmed, "I'm 18 or older");
    assert.equal(adult.payload.consent_sms_email, "yes");
    assert.equal(adult.payload.quiz_funnel, "weight-loss");
  }

  const minor = buildGhlPayload(weightLossQuiz, {
    funnel: "weight-loss",
    answers: {
      quiz_age_confirmed: "under_18",
      quiz_duration: "few-years",
      quiz_tried_self: ["diets"],
      quiz_help_so_far: ["none-yet"],
      quiz_goal: "energy",
      quiz_can_travel: "yes",
    },
    contact,
  });
  assert.deepEqual(minor, { ok: false, error: "stopped" });
});

test("unknown answers and bad contact details are refused", () => {
  const badAnswer = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    answers: { ...energyAnswers, quiz_goal: "invented-condition" },
    contact: {
      firstName: "Alex",
      email: "alex@example.com",
      phone: "5615550100",
      consentSmsEmail: false,
    },
  });
  assert.equal(badAnswer.ok, false);

  const badEmail = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    answers: energyAnswers,
    contact: {
      firstName: "Alex",
      email: "not-an-email",
      phone: "5615550100",
      consentSmsEmail: false,
    },
  });
  assert.equal(badEmail.ok, false);
});

test("schedule signals are an allowlist and ignore extra fields", () => {
  assert.equal(isScheduleMessage({ event: "appointmentBooked", goal: "energy" }), true);
  assert.equal(isScheduleMessage({ type: "calendar-booking" }), true);
  assert.equal(isScheduleMessage({ message: "Schedule" }), true);
  assert.equal(isScheduleMessage({ event: "page-view", funnel: "energy" }), false);
  assert.equal(isScheduleMessage("booked"), false);
  assert.equal(isScheduleMessage({ height: 800 }), false);
});

test("audience variant is stored for the clinic and kept out of ad tags", () => {
  const women = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    variant: "women",
    answers: energyAnswers,
    contact: {
      firstName: "Alex",
      email: "alex@example.com",
      phone: "5615550100",
      consentSmsEmail: false,
    },
  });
  assert.equal(women.ok, true);
  if (women.ok) {
    assert.equal(women.payload.quiz_variant, "women");
    assert.equal(women.payload.quiz_audience, "women");
  }

  const dismissed = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    variant: "men",
    angle: "dismissed",
    answers: energyAnswers,
    contact: {
      firstName: "Alex",
      email: "alex@example.com",
      phone: "5615550100",
      consentSmsEmail: false,
    },
  });
  assert.equal(dismissed.ok, true);
  if (dismissed.ok) assert.equal(dismissed.payload.quiz_angle, "dismissed");

  const rejected = buildGhlPayload(energyQuiz, {
    funnel: "energy",
    variant: "female",
    answers: energyAnswers,
    contact: {
      firstName: "Alex",
      email: "alex@example.com",
      phone: "5615550100",
      consentSmsEmail: false,
    },
  });
  assert.equal(rejected.ok, false);

  const source = readFileSync(new URL("./track-client.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /quiz_variant/);
});

test("tracking helper never accepts quiz fields", () => {
  const source = readFileSync(new URL("./track-client.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /quiz_/);
  assert.match(source, /fbq!\("track", event\)/);
  assert.match(source, /gtag\("event", event\)/);
  assert.match(source, /send_page_view: false/);
});
