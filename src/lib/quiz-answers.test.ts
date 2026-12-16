import assert from "node:assert/strict";
import test from "node:test";
import { buildCapiBody } from "./meta-capi";
import { ghlUpsertBody, parseSafeLead } from "./lead-pipe";
import { readQuizAnswers, saveQuizAnswers } from "./quiz-answers";

const energyBody = {
  firstName: "Alex",
  email: "alex@example.com",
  phone: "5615550100",
  angle: "energy",
  audience: "women",
  quizComplete: true,
  funnel: "energy",
  answers: {
    quiz_duration: "few-years",
    quiz_tried_self: ["supplements", "diets"],
    quiz_help_so_far: ["seen-my-doctor"],
    quiz_goal: "steady-energy",
    quiz_can_travel: "maybe",
  },
};

const weightBody = {
  firstName: "Sam",
  email: "sam@example.com",
  phone: "5615550101",
  angle: "weight-loss",
  audience: "men",
  quizComplete: true,
  funnel: "weight-loss",
  answers: {
    quiz_age_confirmed: "18_or_older",
    quiz_duration: "adult-life",
    quiz_tried_self: ["calorie-counting", "apps"],
    quiz_help_so_far: ["dietitian"],
    quiz_goal: "clothes",
    quiz_can_travel: "no",
  },
};

test("energy answers are read as readable question and answer lines", () => {
  const record = readQuizAnswers(energyBody);
  assert.ok(record);
  assert.equal(record.funnel, "energy");
  assert.deepEqual(record.lines.map((line) => [line.question, line.answer]), [
    ["How long have you been feeling tired or drained?", "A few years"],
    ["What have you tried on your own?", "Diets, Supplements"],
    ["What help have you had so far?", "Seen my doctor"],
    ["What would you most like to get back?", "Steady energy all day"],
    ["Can you travel to Boca Raton, FL for in-person treatment?", "Maybe"],
  ]);
  assert.ok(record.text.startsWith("How long have you been feeling tired or drained?: A few years\n"));
});

test("weight loss answers are read as readable question and answer lines", () => {
  const record = readQuizAnswers(weightBody);
  assert.ok(record);
  assert.equal(record.funnel, "weight-loss");
  assert.equal(record.lines.length, 6);
  assert.deepEqual(record.lines[0], {
    id: "quiz_age_confirmed",
    question: "This consult is for adults 18 and older. Please confirm.",
    answer: "I'm 18 or older",
  });
  assert.equal(record.lines[2].answer, "Calorie counting, Apps or programs");
});

test("answers go nowhere yet, and never into the contact body or Meta", async () => {
  const record = readQuizAnswers(energyBody);
  assert.ok(record);
  assert.equal(await saveQuizAnswers(record, "contact-1"), undefined);

  const parsed = parseSafeLead(energyBody);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const contact = JSON.stringify(ghlUpsertBody(parsed.lead, "loc"));
  for (const word of ["few-years", "A few years", "Supplements", "steady-energy", "quiz_"]) {
    assert.equal(contact.includes(word), false, word);
  }

  const capi = buildCapiBody({
    eventName: "Lead",
    eventId: "evt-12345678",
    origin: "https://start.yourholistichealthconcierge.com",
    pagePath: "/energy/quiz",
    email: "alex@example.com",
    phone: "5615550100",
    firstName: "Alex",
    contentName: "energy-women",
  });
  const meta = JSON.stringify(capi);
  for (const word of ["few-years", "A few years", "Supplements", "answers", "quiz_"]) {
    assert.equal(meta.includes(word), false, word);
  }
});

test("bad or unknown answers are rejected", () => {
  assert.equal(readQuizAnswers({ ...energyBody, answers: undefined }), null);
  assert.equal(readQuizAnswers({ ...energyBody, answers: { ...energyBody.answers, quiz_goal: "nope" } }), null);
  assert.equal(readQuizAnswers({ ...energyBody, answers: { ...energyBody.answers, symptoms: "tired" } }), null);
  assert.equal(readQuizAnswers({ ...energyBody, funnel: "other", angle: "other" }), null);
  assert.equal(
    readQuizAnswers({ ...weightBody, answers: { ...weightBody.answers, quiz_age_confirmed: "under_18" } }),
    null,
  );
});
