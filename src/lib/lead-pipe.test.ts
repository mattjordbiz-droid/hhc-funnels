import assert from "node:assert/strict";
import test from "node:test";
import { ghlCustomFieldIds, ghlQuizCompleteStageId } from "./ghl-fields";
import { ghlUpsertBody, parseSafeLead } from "./lead-pipe";

test("health answers never enter the GoHighLevel body", () => {
  const parsed = parseSafeLead({
    firstName: "Alex",
    lastName: "Lee",
    email: "Alex@Example.com",
    phone: "(561) 555-0100",
    angle: "energy",
    audience: "women",
    quizComplete: true,
    ctaVersion: "v1",
    answers: { quiz_goal: "steady-energy" },
    quiz_tried_self: "Supplements",
    symptoms: "tired",
    medications: "none",
    attribution: {
      utm_source: "facebook",
      utm_medium: "paid",
      utm_campaign: "spring",
      utm_content: "ad",
      fbclid: "",
      gclid: "",
      ad_id: "ad-9",
      landing_path: "/preview/ideal/energy/women",
    },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const body = ghlUpsertBody(parsed.lead, "loc");
  const serialized = JSON.stringify(body);
  assert.equal(serialized.includes("steady-energy"), false);
  assert.equal(serialized.includes("Supplements"), false);
  assert.equal(serialized.includes("tired"), false);
  assert.equal(serialized.includes("quiz_"), false);
  assert.equal(body.email, "alex@example.com");
  assert.deepEqual(body.tags.sort(), [
    "cta-v1",
    "page-energy-women",
    "quiz-complete",
    "src-meta",
  ]);
  assert.deepEqual(
    body.customFields.map((field) => field.id).sort(),
    [
      ghlCustomFieldIds.ad_id,
      ghlCustomFieldIds.cta_version,
      ghlCustomFieldIds.funnel_page,
      ghlCustomFieldIds.utm_campaign,
      ghlCustomFieldIds.utm_content,
      ghlCustomFieldIds.utm_medium,
      ghlCustomFieldIds.utm_source,
    ].sort(),
  );
  assert.equal(body.customFields.every((field) => "field_value" in field && !("key" in field)), true);
  assert.equal(ghlQuizCompleteStageId, "dcd189f2-98f2-403b-b61f-7e57626137e4");
});

test("single-option fields are omitted unless the value is exact", () => {
  const parsed = parseSafeLead({
    firstName: "Sam",
    email: "sam@example.com",
    phone: "5615550101",
    angle: "weight-loss",
    audience: "men",
    quizComplete: true,
    bookingIntent: "quiz",
    preferredContactTime: "Tonight",
    attribution: { utm_source: "google" },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const ids = ghlUpsertBody(parsed.lead, "loc").customFields.map((field) => field.id);
  assert.equal(ids.includes(ghlCustomFieldIds.booking_intent), false);
  assert.equal(ids.includes(ghlCustomFieldIds.preferred_contact_time), false);

  const allowed = parseSafeLead({
    firstName: "Sam",
    email: "sam@example.com",
    phone: "5615550101",
    angle: "weight-loss",
    audience: "men",
    bookingIntent: "Exploring",
    preferredContactTime: "Morning",
  });
  assert.equal(allowed.ok, true);
  if (!allowed.ok) return;
  const fields = ghlUpsertBody(allowed.lead, "loc").customFields;
  assert.equal(
    fields.find((field) => field.id === ghlCustomFieldIds.booking_intent)?.field_value,
    "Exploring",
  );
  assert.equal(
    fields.find((field) => field.id === ghlCustomFieldIds.preferred_contact_time)?.field_value,
    "Morning",
  );
});

test("a direct quiz outcome is tagged and a symptom word is dropped", () => {
  const parsed = parseSafeLead({
    firstName: "Maya",
    email: "maya@example.com",
    phone: "5615550199",
    angle: "energy",
    audience: "women",
    quizComplete: true,
    outcome: "running-on-empty",
    smsConsent: true,
    answers: { weekday: "stacked" },
    symptoms: "tired",
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const body = ghlUpsertBody(parsed.lead, "loc");
  assert.equal(JSON.stringify(body).includes("tired"), false);
  assert.equal(JSON.stringify(body).includes("stacked"), false);
  assert.ok(body.tags.includes("quiz"));
  assert.ok(body.tags.includes("outcome-running-on-empty"));
  assert.ok(body.tags.includes("sms-ok"));

  const dropped = parseSafeLead({
    firstName: "Maya",
    email: "maya@example.com",
    phone: "5615550199",
    angle: "energy",
    audience: "women",
    outcome: "tired",
  });
  assert.equal(dropped.ok, true);
  if (!dropped.ok) return;
  const quiet = JSON.stringify(ghlUpsertBody(dropped.lead, "loc"));
  assert.equal(quiet.includes("tired"), false);
  assert.equal(quiet.includes("outcome-"), false);
});

test("a weight quiz variant and split side are tagged without health text", () => {
  const parsed = parseSafeLead({
    firstName: "Jon",
    email: "jon@example.com",
    phone: "5615550188",
    angle: "weight-loss",
    audience: "men",
    quizComplete: true,
    quizVariant: "weight-loss-men",
    outcome: "schedule-first",
    splitSide: "quiz",
    utm_source: "facebook",
    symptoms: "tired",
    attribution: { utm_source: "facebook", utm_campaign: "spring" },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const body = ghlUpsertBody(parsed.lead, "loc");
  assert.equal(JSON.stringify(body).includes("tired"), false);
  assert.ok(body.tags.includes("quiz"));
  assert.ok(body.tags.includes("quiz-weight-loss-men"));
  assert.ok(body.tags.includes("outcome-schedule-first"));
  assert.ok(body.tags.includes("variant-quiz"));

  const armed = parseSafeLead({
    firstName: "Jon",
    email: "jon@example.com",
    phone: "5615550188",
    arm: "pay",
    outcome: "schedule-first",
  });
  assert.equal(armed.ok, true);
  if (!armed.ok) return;
  assert.ok(ghlUpsertBody(armed.lead, "loc").tags.includes("arm_pay"));
  assert.equal(JSON.stringify(ghlUpsertBody(armed.lead, "loc")).includes("schedule-first"), true);
  assert.equal(
    body.customFields.find((field) => field.id === ghlCustomFieldIds.utm_source)?.field_value,
    "facebook",
  );

  const dropped = parseSafeLead({
    firstName: "Jon",
    email: "jon@example.com",
    phone: "5615550188",
    quizVariant: "not-a-quiz",
    splitSide: "soon",
    outcome: "pounds",
  });
  assert.equal(dropped.ok, true);
  if (!dropped.ok) return;
  const quiet = ghlUpsertBody(dropped.lead, "loc").tags.join(" ");
  assert.equal(quiet.includes("not-a-quiz"), false);
  assert.equal(quiet.includes("soon"), false);
  assert.equal(quiet.includes("pounds"), false);
});

test("google source tag and a missing token stay non-health", () => {
  const parsed = parseSafeLead({
    firstName: "Sam",
    email: "sam@example.com",
    phone: "5615550101",
    angle: "weight-loss",
    audience: "men",
    quizComplete: false,
    ctaVersion: "v2",
    attribution: { utm_source: "google", landing_path: "/preview/ideal/weight-loss/men" },
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.deepEqual(ghlUpsertBody(parsed.lead, "loc").tags.sort(), [
    "cta-v2",
    "page-weight-loss-men",
    "src-google",
  ]);
});
