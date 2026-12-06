# Lead and tracking setup

Nothing in this pipe runs until the variables below are set. With `GHL_PRIVATE_TOKEN` unset, `POST /api/lead` accepts a valid contact, does not call GoHighLevel, and logs dry-run mode. Marketing tags stay unloaded until cookie consent is accepted and their ids are set.

Quiz health answers are not sent to GoHighLevel, GA4, or Meta. The server drops `answers` and any `quiz_*` field before building the contact.

## Environment variables

| Variable | Required for | Where to get it |
| --- | --- | --- |
| `GHL_PRIVATE_TOKEN` | Live contact upsert and opportunity | HighLevel: Settings, Private Integrations, create a token with contacts and opportunities write access. Server only. Never prefix with `NEXT_PUBLIC_`. |
| `GHL_LOCATION_ID` | Live contact upsert | HighLevel location id. Defaults to `lKuUHwOH5Mzb3n9gw8A7` when unset. |
| `NEXT_PUBLIC_GA4_ID` | GA4 `page_view`, `quiz_start`, `quiz_complete`, `generate_lead`, `consult_booking_click` | GA4 Admin, Data streams, Measurement ID (`G-...`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel PageView and Lead | Meta Events Manager, the pixel id. |
| `META_CAPI_TOKEN` | Server Lead event, deduped with the pixel `event_id` | Events Manager, Settings, Conversions API, generate an access token. Server only. |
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
4. Meta Test Events. Set the pixel id and CAPI token, accept cookies, submit a test lead. In Events Manager, Test Events, confirm one Lead from the browser and one from the server sharing the same event id. The event should show content category `consult`, not the page slug.
5. GA4 DebugView. Set the measurement id, accept cookies, and walk the quiz. Confirm `page_view`, `quiz_start`, `quiz_complete`, and `generate_lead`. Click the navy "Book your call with Liz" button and confirm `consult_booking_click`.
6. Google Ads. Set the ads id and lead label, accept cookies, and submit a lead. Confirm the conversion in Google Ads diagnostics. Enhanced conversions receive only the email and phone.

The browser Meta PageView cannot be pointed at a neutral path. `fbevents.js` sets the document location from `window.location.href`, and Meta does not provide a supported override. The condition slug, such as `/preview/ideal/weight-loss/women`, is visible to Meta on that PageView. Event parameters do not include the slug. The Lead event uses content category `consult`. The server Conversions API Lead uses the site origin plus `/consult` as `event_source_url`. If Meta drops browser PageViews because the URL is health-related, the server Lead event still uses the neutral path.
