import assert from "node:assert/strict";
import test from "node:test";
import {
  energyOutcomeOrder,
  energyQuizDefaultHook,
  energyQuizExperiment,
  energyQuizHook,
  energyQuizQuestions,
  energyResultFacts,
  energyTypeLine,
  pickEnergyOutcome,
  scoreEnergyQuiz,
  visibleEnergyResultText,
} from "./energy-direct-quiz";

function choose(optionIndex: number) {
  return Object.fromEntries(energyQuizQuestions.map((question) => [question.id, question.options[optionIndex]!.id]));
}

test("each question has four lifestyle answers", () => {
  assert.equal(energyQuizQuestions.length >= 6 && energyQuizQuestions.length <= 7, true);
  for (const question of energyQuizQuestions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options.map((option) => option.id)).size, 4);
  }
});

test("a full set of first answers scores the running-on-empty type", () => {
  assert.equal(scoreEnergyQuiz(choose(0)), "running-on-empty");
});

test("quiet-rest answers score the restless rester", () => {
  const answers = choose(0);
  answers.weekday = "mind";
  answers.feel = "rested";
  answers.time = "window";
  answers.plan = "purpose";
  answers.conversation = "video-quiet";
  answers.invest = "rest";
  answers.worth = "off";
  assert.equal(scoreEnergyQuiz(answers), "restless-rester");
});

test("rebuild answers score the ready rebuilder", () => {
  const answers = choose(0);
  answers.weekday = "rebuild";
  answers.feel = "rebuilt";
  answers.time = "room";
  answers.plan = "personal";
  answers.conversation = "virtual-first";
  answers.invest = "ready";
  answers.worth = "keep";
  assert.equal(scoreEnergyQuiz(answers), "ready-rebuilder");
});

test("a missing or unknown answer does not invent a type", () => {
  const answers = choose(1);
  delete answers.worth;
  assert.equal(scoreEnergyQuiz(answers), null);
  answers.worth = "exhausted";
  assert.equal(scoreEnergyQuiz(answers), null);
});

test("ties keep the earlier outcome in the declared order", () => {
  assert.deepEqual(energyOutcomeOrder.slice(0, 2), ["running-on-empty", "restless-rester"]);
  assert.equal(
    pickEnergyOutcome({ "running-on-empty": 4, "restless-rester": 4, "ready-rebuilder": 1 }),
    "running-on-empty",
  );
  assert.equal(
    pickEnergyOutcome({ "running-on-empty": 0, "restless-rester": 0, "ready-rebuilder": 0 }),
    null,
  );
});

test("the result line uses a first name and pending facts stay hidden", () => {
  assert.equal(energyTypeLine("Sarah"), "Sarah, your energy reset type is");
  assert.equal(energyTypeLine("  "), "Your energy reset type is");
  assert.equal(energyResultFacts.showConsultLength, true);
  assert.equal(energyResultFacts.showCredit, true);
  assert.equal(energyResultFacts.showOversight, false);
  const visible = visibleEnergyResultText();
  assert.equal(visible.includes("Plan on about an hour."), true);
  assert.equal(visible.includes("within a month"), false);
  assert.equal(
    visible.includes("Your $150 goes toward any treatment or bloodwork if you move ahead."),
    true,
  );
  assert.equal(visible.includes("physician oversight"), false);
  assert.equal(visible.includes("Registered Nurse"), false);
  assert.equal(/\bRN\b/.test(visible), false);
  assert.equal(visible.includes("Liz Suarez"), true);
});

test("the hook param is ready and does not split live traffic", () => {
  assert.equal(energyQuizExperiment.active, false);
  assert.equal(energyQuizExperiment.controlPath, "/energy/women");
  assert.equal(energyQuizExperiment.challengerPath, "/quiz/energy");
  assert.equal(energyQuizHook(null).id, energyQuizDefaultHook);
  assert.equal(energyQuizHook("steady").title, "Find the reset that fits your week");
  assert.equal(energyQuizHook("nope").id, energyQuizDefaultHook);
});
