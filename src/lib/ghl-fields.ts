/**
 * Verified GoHighLevel custom field ids.
 * The upsert `customFields` array is `{ id, field_value }`.
 * The fieldKey for each id is in the comment above it.
 */
export const ghlCustomFieldIds = {
  /** contact.funnel_page */
  funnel_page: "pzB5Lh8J2xUF2Mr1z8cp",
  /** contact.cta_version */
  cta_version: "3SiUxCpYrPmac8gNOzkM",
  /** contact.utm_source */
  utm_source: "npvovCr6O78aEFeCIHe7",
  /** contact.utm_medium */
  utm_medium: "pm595gkxbs60GmVamDtI",
  /** contact.utm_campaign */
  utm_campaign: "aEQOfrI8rMfS1Sn4AeJc",
  /** contact.utm_content */
  utm_content: "pzKmsBq4UE1QFP0M7JCi",
  /** contact.ad_id */
  ad_id: "s9gFQXmoyHJsHREuxFIk",
  /** contact.preferred_contact_time. Options: Morning | Afternoon | Evening */
  preferred_contact_time: "qIWe28jwGbxwDc1z820D",
  /** contact.booking_intent. Options: Ready to book | Exploring | Not sure yet */
  booking_intent: "zqLl4M5aiANAr7S5ix8v",
} as const;

export const preferredContactTimes = ["Morning", "Afternoon", "Evening"] as const;
export const bookingIntents = ["Ready to book", "Exploring", "Not sure yet"] as const;

/** Consult Funnel. */
export const ghlPipelineId = "xxsUBYEPqvELGRmQvUFc";
/** Stage name: Quiz complete. */
export const ghlQuizCompleteStageId = "dcd189f2-98f2-403b-b61f-7e57626137e4";
/** Stage name: New lead. */
export const ghlNewLeadStageId = "f6227c87-3afb-4b46-9bb9-29981bb9c906";
export const ghlDefaultLocationId = "lKuUHwOH5Mzb3n9gw8A7";
