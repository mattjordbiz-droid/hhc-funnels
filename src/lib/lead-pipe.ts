import { sourceTag, type Attribution } from "@/lib/attribution";
import { parseTestArm, armTag, type TestArm } from "@/lib/arm-router";
import { isQuizSplitSide, type QuizSplitSide } from "@/lib/direct-quiz";
import { isDirectOutcomeId, isDirectQuizId, type DirectQuizId } from "@/lib/direct-quizzes";
import {
  bookingIntents,
  ghlCustomFieldIds,
  ghlDefaultLocationId,
  ghlPipelineId,
  ghlQuizCompleteStageId,
  preferredContactTimes,
} from "@/lib/ghl-fields";

const pageTags = {
  "weight-loss:women": "page-weight-loss-women",
  "weight-loss:men": "page-weight-loss-men",
  "energy:women": "page-energy-women",
  "energy:men": "page-energy-men",
} as const;

const healthKeys = new Set([
  "answers",
  "symptoms",
  "conditions",
  "medications",
  "medication",
  "diagnosis",
  "health",
  "quiz_duration",
  "quiz_tried_self",
  "quiz_help_so_far",
  "quiz_goal",
  "quiz_can_travel",
  "quiz_age_confirmed",
]);

export type SafeLead = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  angle: string;
  audience: string;
  quizComplete: boolean;
  ctaVersion: "v1" | "v2";
  preferredContactTime: string;
  bookingIntent: string;
  eventId: string;
  attribution: Attribution;
  /** Lifestyle quiz type. Empty unless it matches an allowlisted outcome. */
  outcome: string;
  /** Direct quiz id, for example weight-loss-men. Tagged as quiz-<id>. */
  quizVariant: DirectQuizId | "";
  /** Future split side from ?variant=. Tagged as variant-quiz or variant-page. */
  splitSide: QuizSplitSide | "";
  /** 3-way test arm. Tagged arm_quiz, arm_pay, or arm_video. */
  arm: TestArm | "";
  smsConsent: boolean;
};

export type LeadRejection = { ok: false; error: string; status: number };
export type LeadDraft = { ok: true; lead: SafeLead };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, max) : "";
}

export function stripHealthFields(input: Record<string, unknown>) {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    const lowered = key.toLowerCase();
    if (lowered.startsWith("quiz_") || healthKeys.has(lowered)) continue;
    clean[key] = value;
  }
  return clean;
}

export function parseSafeLead(input: unknown): LeadDraft | LeadRejection {
  if (!isRecord(input)) return { ok: false, error: "Please check your details and try again.", status: 400 };
  const source = stripHealthFields(input);
  const firstName = text(source.firstName, 60);
  const lastName = text(source.lastName, 60);
  const email = text(source.email, 120).toLowerCase();
  const phone = text(source.phone, 30);
  const digits = phone.replace(/\D/g, "");
  if (firstName.length < 1 || !/[\p{L}]/u.test(firstName)) {
    return { ok: false, error: "Please check your details and try again.", status: 400 };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please check your details and try again.", status: 400 };
  }
  if (digits.length < 10 || digits.length > 15) {
    return { ok: false, error: "Please check your details and try again.", status: 400 };
  }
  const angle = text(source.angle, 40);
  const audience = text(source.audience, 20);
  const ctaRaw = text(source.ctaVersion, 8);
  const ctaVersion = ctaRaw === "v2" ? "v2" : "v1";
  const preferredRaw = text(source.preferredContactTime, 80);
  const bookingRaw = text(source.bookingIntent, 40);
  const attrIn = isRecord(source.attribution) ? source.attribution : {};
  const outcomeRaw = text(source.outcome, 40);
  const quizVariantRaw = text(source.quizVariant, 40);
  const splitRaw = text(source.splitSide, 8);
  const armRaw = text(source.arm, 8);
  const attribution: Attribution = {
    utm_source: text(attrIn.utm_source, 120),
    utm_medium: text(attrIn.utm_medium, 120),
    utm_campaign: text(attrIn.utm_campaign, 120),
    utm_content: text(attrIn.utm_content, 120),
    fbclid: text(attrIn.fbclid, 120),
    gclid: text(attrIn.gclid, 120),
    ad_id: text(attrIn.ad_id, 120),
    landing_path: text(attrIn.landing_path, 180),
  };
  return {
    ok: true,
    lead: {
      firstName,
      lastName,
      email,
      phone,
      angle,
      audience,
      quizComplete: source.quizComplete === true,
      ctaVersion,
      preferredContactTime: preferredContactTimes.includes(preferredRaw as (typeof preferredContactTimes)[number])
        ? preferredRaw
        : "",
      bookingIntent: bookingIntents.includes(bookingRaw as (typeof bookingIntents)[number])
        ? bookingRaw
        : "",
      eventId: text(source.eventId, 80),
      attribution,
      outcome: isDirectOutcomeId(outcomeRaw) ? outcomeRaw : "",
      quizVariant: isDirectQuizId(quizVariantRaw) ? quizVariantRaw : "",
      splitSide: isQuizSplitSide(splitRaw) ? splitRaw : "",
      arm: parseTestArm(armRaw) ?? "",
      smsConsent: source.smsConsent === true,
    },
  };
}

export function pageTag(angle: string, audience: string) {
  const key = `${angle}:${audience}` as keyof typeof pageTags;
  return pageTags[key] ?? null;
}

export function leadTags(lead: SafeLead) {
  const tags: string[] = [`cta-${lead.ctaVersion}`];
  const page = pageTag(lead.angle, lead.audience);
  if (page) tags.push(page);
  const source = sourceTag(lead.attribution.utm_source);
  if (source) tags.push(source);
  if (lead.quizComplete) tags.push("quiz-complete");
  if (lead.outcome) tags.push("quiz", `outcome-${lead.outcome}`);
  if (lead.quizVariant) tags.push(`quiz-${lead.quizVariant}`);
  if (lead.splitSide) tags.push(`variant-${lead.splitSide}`);
  if (lead.arm) tags.push(armTag(lead.arm));
  if (lead.smsConsent) tags.push("sms-ok");
  return tags;
}

function fieldValue(id: string, value: string) {
  if (!value) return null;
  return { id, field_value: value };
}

export function ghlUpsertBody(lead: SafeLead, locationId: string) {
  const adId = lead.attribution.ad_id || lead.attribution.fbclid || lead.attribution.gclid;
  const funnelPage = lead.attribution.landing_path || pageTag(lead.angle, lead.audience) || "";
  const values: Record<keyof typeof ghlCustomFieldIds, string> = {
    funnel_page: funnelPage,
    cta_version: lead.ctaVersion,
    utm_source: lead.attribution.utm_source,
    utm_medium: lead.attribution.utm_medium,
    utm_campaign: lead.attribution.utm_campaign,
    utm_content: lead.attribution.utm_content,
    ad_id: adId,
    preferred_contact_time: lead.preferredContactTime,
    booking_intent: lead.bookingIntent,
  };
  const customFields = Object.entries(values)
    .map(([name, value]) => fieldValue(ghlCustomFieldIds[name as keyof typeof ghlCustomFieldIds], value))
    .filter((item) => item !== null);
  return {
    locationId,
    firstName: lead.firstName,
    lastName: lead.lastName || undefined,
    email: lead.email,
    phone: lead.phone,
    tags: leadTags(lead),
    source: lead.attribution.utm_source || "website",
    customFields,
  };
}

const hits = new Map<string, number[]>();

export function rateLimit(ip: string, now = Date.now()) {
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export function resetRateLimit() {
  hits.clear();
}

type FetchLike = typeof fetch;

const ghlHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Version: "2021-07-28",
  Accept: "application/json",
  "Content-Type": "application/json",
});

export async function deliverLead(lead: SafeLead, fetchImpl: FetchLike = fetch) {
  const token = process.env.GHL_PRIVATE_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID || ghlDefaultLocationId;
  const upsert = ghlUpsertBody(lead, locationId);
  if (!token) {
    console.info("GHL dry-run: GHL_PRIVATE_TOKEN is unset. Lead was not sent.", {
      tags: upsert.tags,
      customFields: ghlCustomFieldIds,
      pipelineStageId: ghlQuizCompleteStageId,
    });
    return { ok: true as const, delivered: false, mode: "dry-run" as const };
  }

  const contactResponse = await fetchImpl("https://services.leadconnectorhq.com/contacts/upsert", {
    method: "POST",
    headers: ghlHeaders(token),
    body: JSON.stringify(upsert),
    cache: "no-store",
  });
  if (!contactResponse.ok) {
    console.error("GHL contact upsert failed", contactResponse.status);
    return { ok: false as const, error: "We couldn't send that just now. Please try again.", status: 502 };
  }
  const contactBody = (await contactResponse.json()) as { contact?: { id?: string }; id?: string };
  const contactId = contactBody.contact?.id || contactBody.id;

  if (lead.quizComplete && contactId) {
    const opportunity = await fetchImpl("https://services.leadconnectorhq.com/opportunities/", {
      method: "POST",
      headers: ghlHeaders(token),
      body: JSON.stringify({
        pipelineId: ghlPipelineId,
        locationId,
        name: "Quiz complete",
        pipelineStageId: ghlQuizCompleteStageId,
        status: "open",
        contactId,
      }),
      cache: "no-store",
    });
    if (!opportunity.ok) console.error("GHL opportunity failed", opportunity.status);
  }

  return { ok: true as const, delivered: true, mode: "live" as const, contactId };
}

export function sha256(value: string) {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)).then((buffer) =>
    [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join(""),
  );
}

export function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `1${digits}`;
  return digits;
}

export async function sendMetaLead(
  lead: SafeLead,
  request: { ip: string; userAgent: string; origin: string },
) {
  const token = process.env.META_CAPI_TOKEN;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!token || !pixelId || !lead.eventId) return;
  const [emailHash, phoneHash] = await Promise.all([
    sha256(lead.email.trim().toLowerCase()),
    sha256(normalizePhone(lead.phone)),
  ]);
  const response = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_token: token,
      data: [
        {
          event_name: "Lead",
          event_time: Math.floor(Date.now() / 1000),
          event_id: lead.eventId,
          action_source: "website",
          event_source_url: `${request.origin.replace(/\/$/, "")}/consult`,
          user_data: {
            em: [emailHash],
            ph: [phoneHash],
            client_ip_address: request.ip,
            client_user_agent: request.userAgent,
          },
          custom_data: { content_category: "consult" },
        },
      ],
    }),
    cache: "no-store",
  });
  if (!response.ok) console.error("Meta CAPI Lead failed", response.status);
}

export async function sendMetaStandardEvent(input: {
  eventName: "Purchase" | "Schedule";
  eventId: string;
  request: { ip: string; userAgent: string; origin: string };
}) {
  const token = process.env.META_CAPI_TOKEN;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!token || !pixelId || !input.eventId) return;
  const customData =
    input.eventName === "Purchase"
      ? { value: 150, currency: "USD", content_category: "consult" }
      : { content_category: "consult" };
  const response = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      access_token: token,
      data: [
        {
          event_name: input.eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: input.eventId,
          action_source: "website",
          event_source_url: `${input.request.origin.replace(/\/$/, "")}/consult`,
          user_data: {
            client_ip_address: input.request.ip,
            client_user_agent: input.request.userAgent,
          },
          custom_data: customData,
        },
      ],
    }),
    cache: "no-store",
  });
  if (!response.ok) console.error("Meta CAPI event failed", input.eventName, response.status);
}
