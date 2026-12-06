import assert from "node:assert/strict";
import test from "node:test";
import {
  assignQuizSplit,
  quizCopyBlob,
  quizResultFacts,
  quizSplitSide,
  scoreDirectQuiz,
  type DirectQuiz,
} from "./direct-quiz";
import { directQuizzes, energyMenQuiz, weightMenQuiz, weightWomenQuiz } from "./direct-quizzes";

const banned =
  /\b(pounds?|lbs?|bmi|sizes?|glp-1|semaglutide|peptides?|diet|diets|keto|calories?|lose|weight|before|after|cure|treat|guarantee|free|rn)\b|—/i;

function answers(quiz: DirectQuiz, choices: Record<string, string>) {
  return Object.fromEntries(quiz.questions.map((question) => [question.id, choices[question.id] ?? ""]));
}

test("each direct quiz scores three distinct types and rejects a gap", () => {
  for (const quiz of directQuizzes) {
    assert.equal(quiz.questions.length >= 6 && quiz.questions.length <= 7, true);
    assert.equal(quiz.outcomes.length, 3);
    for (const question of quiz.questions) assert.equal(question.options.length, 4);
    for (const outcome of quiz.outcomes) {
      const choices: Record<string, string> = {};
      for (const question of quiz.questions) {
        const match = question.options.find((option) => (option.points[outcome.id] ?? 0) >= 2);
        assert.ok(match, `${quiz.id} ${outcome.id} ${question.id}`);
        choices[question.id] = match!.id;
      }
      assert.equal(scoreDirectQuiz(quiz, answers(quiz, choices)), outcome.id);
    }
    const partial = answers(quiz, {});
    delete partial[quiz.questions[0]!.id];
    assert.equal(scoreDirectQuiz(quiz, partial), null);
  }
});

test("weight copy stays free of body, medication, and result claims", () => {
  for (const quiz of [weightWomenQuiz, weightMenQuiz]) {
    assert.equal(banned.test(quizCopyBlob(quiz)), false, quizCopyBlob(quiz));
  }
  assert.equal(quizResultFacts.showConsultLength, true);
  assert.equal(quizResultFacts.showCredit, false);
  assert.equal(quizResultFacts.showOversight, false);
});

test("splits stay inactive and the 50/50 helper is ready", () => {
  for (const quiz of directQuizzes) {
    assert.equal(quiz.experiment.active, false);
    assert.equal(quiz.experiment.split, "50/50");
    assert.equal(assignQuizSplit(quiz.experiment, 0.1), null);
    assert.equal(assignQuizSplit(quiz.experiment, 0.9), null);
  }
  assert.equal(quizSplitSide(0.1), "page");
  assert.equal(quizSplitSide(0.49), "page");
  assert.equal(quizSplitSide(0.5), "quiz");
  assert.equal(quizSplitSide(0.9), "quiz");
});

test("energy men is not a renamed copy of the women's prompts", () => {
  const women = new Set<string>(directQuizzes[0]!.questions.map((question) => question.prompt));
  const shared = energyMenQuiz.questions.filter((question) => women.has(question.prompt));
  assert.equal(shared.length, 0);
});
