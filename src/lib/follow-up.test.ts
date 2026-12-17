import assert from "node:assert/strict";
import test from "node:test";
import {
  followUpContact,
  followUpContactStepLine,
  followUpDirectContactStepLine,
  followUpLandingStepLine,
  followUpResultLine,
} from "../config/follow-up";

const lines = () => [
  followUpResultLine(),
  followUpContactStepLine(),
  followUpDirectContactStepLine(),
  followUpLandingStepLine(),
];

test("follow-up lines name Liz Suarez for now", () => {
  assert.equal(followUpContact, "Liz Suarez");
  for (const line of lines()) assert.match(line, /Liz Suarez/);
});

test("follow-up lines follow the copy rules", () => {
  for (const line of lines()) {
    assert.doesNotMatch(line, /—|–/);
    assert.doesNotMatch(line, /\b(free|RN|cure|guarantee)\b/i);
    assert.doesNotMatch(line, /\$150/);
  }
});
