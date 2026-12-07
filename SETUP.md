# Lead and tracking setup

Nothing in the GoHighLevel pipe runs until the variables below are set. With `GHL_PRIVATE_TOKEN` unset, `POST /api/lead` accepts a valid contact, does not call GoHighLevel, and logs dry-run mode. GA4 and Google Ads stay unloaded until cookie consent is accepted and their ids are set. The Meta pixel loads on every page when `NEXT_PUBLIC_META_PIXEL_ID` is set. With `META_CAPI_TOKEN` unset, server events are skipped and that miss is logged once.

Quiz health answers are not sent to GoHighLevel, GA4, or Meta. The server drops `answers` and any `quiz_*` field before building the contact.

## Environment variables

| Variable | Required for | Where to get it |
| --- | --- | --- |
| `GHL_PRIVATE_TOKEN` | Live contact upsert and opportunity | HighLevel: Settings, Private Integrations, create a token with contacts and opportunities write access. Server only. Never prefix with `NEXT_PUBLIC_`. |
| `GHL_LOCATION_ID` | Live contact upsert | HighLevel location id. Defaults to `lKuUHwOH5Mzb3n9gw8A7` when unset. |
| `NEXT_PUBLIC_GA4_ID` | GA4 `page_view`, `quiz_start`, `quiz_complete`, `generate_lead`, `consult_booking_click` | GA4 Admin, Data streams, Measurement ID (`G-...`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel PageView, ViewContent, Lead, and Schedule | Meta Events Manager, the pixel id. |
| `META_CAPI_TOKEN` | Server Lead and Schedule, deduped with the pixel `event_id` | Events Manager, Settings, Conversions API, generate an access token. Server only. Never prefix with `NEXT_PUBLIC_`. |
| `META_TEST_EVENT_CODE` | Optional Test Events code | Events Manager, Test Events. Server only. Leave blank in production. |
| `NEXT_PUBLIC_GADS_ID` | Google Ads tag | Google Ads, Tools, Conversions, the `AW-...` id. |
| `NEXT_PUBLIC_GADS_LEAD_LABEL` | Lead conversion | The conversion label paired with the Google Ads id. |

Copy them into `.env.local`. Restart the dev server after changing them.

Custom field ids live in `ghlCustomFieldIds` in `src/lib/ghl-fields.ts`. The upsert sends `{ id, field_value }`. Each id is commented with its field key, such as `contact.funnel_page`. `contact.preferred_contact_time` is sent only as `Morning`, `Afternoon`, or `Evening`. `contact.booking_intent` is sent only as `Ready to book`, `Exploring`, or `Not sure yet`. Any other value is omitted.

The quiz button label and its tag are `idealCtaVersion` in `src/lib/ideal-cta.ts`. `v1` is "Start your 2-minute check" (`cta-v1`). `v2` is "Find out what's going on" (`cta-v2`).

## What gets stored

On the first landing, UTMs, `fbclid`, `gclid`, and `ad_id` are saved in the first-party cookie `yhhc_attr` and in `sessionStorage`. The lead route reads that cookie. `contact.ad_id` uses the ad id, then `fbclid`, then `gclid`.

Tags on a finished ideal-page quiz: `page-weight-loss-women`, `page-weight-loss-men`, `page-energy-women`, or `page-energy-men`; `cta-v1` or `cta-v2`; `src-meta` or `src-google` when `utm_source` matches; and `quiz-complete`.

An opportunity is created in the Consult Funnel pipeline `xxsUBYEPqvELGRmQvUFc` at the Quiz complete stage `dcd189f2-98f2-403b-b61f-7e57626137e4`. The New lead stage id `f6227c87-3afb-4b46-9bb9-29981bb9c906` is stored beside it and is not used for this submit. There is no runtime pipeline lookup.

## Test checklist

1. Dry run. Leave `GHL_PRIVATE_TOKEN` unset. POST a name, email, and phone to `/api/lead`. Expect `{"ok":true,"delivered":false,"mode":"dry-run"}` and a server log that the token is unset. POST the same body with `answers` or `quiz_goal` and confirm those values are not in the log.
2. Bad input. POST an empty body. Expect HTTP 400 and a short error. POST more than 8 times in 10 minutes from one IP. Expect HTTP 429.
3. GoHighLevel. Set the token and location id. Submit the quiz with a test email. In HighLevel, confirm the contact, tags, custom fields, and an opportunity at Quiz complete. Confirm the contact has no quiz symptoms or conditions.
4. Meta Test Events. Set the pixel id, the CAPI token, and `META_TEST_EVENT_CODE`. Open a funnel landing page and confirm PageView, then ViewContent with content name `energy-women` (or the matching slug). Submit a test lead. In Events Manager, Test Events, confirm one browser Lead and one server Lead sharing the same event id. Click the Jane booking button and confirm Schedule from the browser and the server, also sharing an event id, with value 150 USD. Event parameters are the funnel slug and, on Schedule, that value. They do not include quiz answers, symptoms, or conditions. Leave `META_CAPI_TOKEN` blank and confirm the server logs once that it is unset, and the page still loads.
5. GA4 DebugView. Set the measurement id, accept cookies, and walk the quiz. Confirm `page_view`, `quiz_start`, `quiz_complete`, and `generate_lead`. Click the navy "Book your call with Liz" button and confirm `consult_booking_click`.
6. Google Ads. Set the ads id and lead label, accept cookies, and submit a lead. Confirm the conversion in Google Ads diagnostics. Enhanced conversions receive only the email and phone.

The Meta pixel loads with `next/script` (`afterInteractive`) when the pixel id is set. PageView fires on the first load and again on each App Router route change. `fbevents.js` still records the browser URL for that PageView, and this site does not put quiz answers in the address. ViewContent on a funnel landing sends `content_name` as the funnel slug, such as `energy-women`. Lead fires after a quiz contact is accepted, and Schedule fires when a Jane booking link is clicked, before the same-tab navigation. The server sends the same Lead and Schedule to `graph.facebook.com/v21.0/{pixel}/events` with `action_source` `website`, a query-free `event_source_url`, the client IP and user agent, `_fbp` / `_fbc` when present, and SHA-256 hashes of email, phone, first name, and zip when those values exist. The browser and server share `event_id`. Custom data is only the funnel slug and, on Schedule, 150 USD.
