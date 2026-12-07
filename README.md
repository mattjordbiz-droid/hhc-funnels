# Your Holistic Health Concierge

Marketing funnels for a physician-overseen practice in Boca Raton, Florida. Two paths — energy and weight — each with a landing page, a short check, and a result page.

This is a front-end preview. Booking, the care-desk handoff, and ad tags are wired to environment variables and stay quiet until those are filled in.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

```bash
npm test
npm run lint
npm run build
```

## Routes

| Path | What it is |
| --- | --- |
| `/` | Front door into both funnels |
| `/energy` | Energy landing page, gender-neutral (search) |
| `/energy/women` | Energy landing page for women's ads |
| `/energy/men` | Energy landing page for men's ads |
| `/energy/quiz` | Energy check, shared by all three energy pages |
| `/energy/result` | Energy summary and booking |
| `/weight-loss` | Weight landing page, gender-neutral, adults 18+ |
| `/weight-loss/women` | Weight landing page for women's ads, adults 18+ |
| `/weight-loss/men` | Weight landing page for men's ads, adults 18+ |
| `/weight-loss/quiz` | Weight check, shared by all three weight pages |
| `/weight-loss/result` | Weight summary and booking |
| `/privacy`, `/terms` | Placeholder policy pages |
| `/events/lead`, `/events/schedule` | Neutral pages used only to fire ad events |

The check keeps answers in `sessionStorage` on this device. They are never put in the page address or a query string.

## Edit the check

Each funnel has one config file:

- `src/config/energy.ts`
- `src/config/weight-loss.ts`

Questions, button labels, and the result-page phrasing all live there.

To add a "help so far" choice, add an object to the named list at the top of that file:

- `energyHelpSoFarOptions`
- `weightLossHelpSoFarOptions`

`label` is the button text and the value stored in GoHighLevel. `summary` is the phrase used in the result sentence. Set `exclusive: true` on a choice that should clear the others, such as "None yet".

The shared page (reframe, how it works, FAQ) is `energyPage` or `weightLossPage`. The audience-specific copy is `energyVariants` and `weightLossVariants`: hero, subhead, "Sound familiar?" items, image-slot labels, and testimonial placeholder order. Each variant is `women`, `men`, or `neutral`. The check itself does not change.

Opening a landing page remembers the audience and the ad angle in this browser. The quiz link also carries `audience` and `angle` so the clinic can see which page the lead came from. Those two values are sent to GoHighLevel as `quiz_audience` and `quiz_angle`. They are not sent to Meta or Google.

Shared price, disclaimer, FAQ answers, and the three steps are in `src/config/site.ts`.

## Brand theme

Colors, fonts, corner radius, logos, and photographs live in `src/config/theme.ts`. Files are in `public/brand` and `public/photos`.

- Headings are Cormorant Garamond. Body text is Montserrat.
- Carbon Black is the text color. Graphite is secondary text. Stone Gray is used for borders, not for paragraphs, because it is too light on the page background.
- Primary buttons, including the sticky bar, are Smokey Blue `#3F5D73` with white text (6.94:1). Hover is `#2F4554` (10:1). Sage stays on eyebrows, icons, and the focus ring. Official sage `#7F9486` with white is 3.24:1, so small sage text uses `#5C7064` (5.31:1).
- Dark bands (the reframe, the final call to action, the price card, and the footer) use deep navy `#141E2B`. Page backgrounds are `#FAFBFC` and `#F2F5F7`.
- `logo.src` is the horizontal SVG for the light header. `logo.whiteSrc` is the white lockup for the navy footer.
- `photos` names the clinic images. Each landing variant chooses `heroPhoto` and `carePhoto`. Liz is the practitioner; her credentials line is `liz.credentials` in `src/config/site.ts`. The hero video slot stays a placeholder. `public/photos/clinic-device.webp` is on disk and not placed, because the device fills that frame.

### Copy rules for anyone editing

- Say **physician-overseen**. Do not say physician-led or doctor-led.
- Do not name drugs, and do not use EBOO, ozone, stem cells, or PRP.
- Do not use cure, miracle, or guarantee language, and do not promise pounds or other results.
- Do not tell a reader they "have" or "are" a condition. Describe situations.
- No before/after photos, and no photos of real people standing in for patients. Image areas are labeled placeholders: "Placeholder for Liz's video", "Photo of Liz", "Physician headshot", "Clinic photo".
- Testimonials stay labeled "Testimonial coming soon" until the practice has real ones. Each card keeps the line "Individual experiences vary".
- The `$150` consult price stays off the hero and off How it works. It belongs in the FAQ answer "What does the consult cost?" and on the result page.

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Where it is read | Purpose |
| --- | --- | --- |
| `GHL_WEBHOOK_URL` | Server only | GoHighLevel inbound webhook or form endpoint. Health answers are posted here and nowhere else. |
| `NEXT_PUBLIC_GHL_CALENDAR_EMBED_URL` | Unused | Booking buttons go to Jane. This variable no longer renders a calendar. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Neutral event pages | Meta Pixel ID. Blank disables the pixel. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Neutral event pages | GA4 measurement ID. Blank disables the tag. |
| `NEXT_PUBLIC_SITE_URL` | Metadata and sitemap | Absolute site URL, no trailing path. |

Leave the webhook blank for a local preview. The check still finishes and the result page still opens. Nothing is logged except a one-line note that the URL is unset. The request body is never written to the log.

## GoHighLevel field mapping

`submitQuizLead` in `src/app/actions/submit-lead.ts` is the only function that posts the check. It sends one JSON object to `GHL_WEBHOOK_URL`. Map these keys to contact fields and custom fields in the workflow.

Multi-select answers are the option **labels**, in the order they appear in the config, joined with a comma and a space.

| Key | Source | Example |
| --- | --- | --- |
| `first_name` | First name | `Alex` |
| `email` | Email, lowercased | `alex@example.com` |
| `phone` | Phone, as typed | `(561) 555-0100` |
| `consent_sms_email` | Checkbox. Unticked unless the person checks it. | `yes` or `no` |
| `quiz_funnel` | Which check | `energy` or `weight-loss` |
| `quiz_variant` | Audience stored for the clinic | `women`, `men`, or `neutral` |
| `quiz_audience` | Same audience, named for the CRM | `women`, `men`, or `neutral` |
| `quiz_angle` | Which ad page they opened | `energy`, `weight-loss`, `dismissed`, `brain-fog`, or `clothes-not-fitting` |
| `quiz_duration` | How long | `A few years` |
| `quiz_tried_self` | Tried on their own | `Diets, Supplements` |
| `quiz_help_so_far` | Help so far | `Standard blood work` |
| `quiz_goal` | What they want back | `Steady energy all day` |
| `quiz_can_travel` | Travel to Boca Raton for treatment | `Yes`, `Maybe`, or `No` |
| `quiz_age_confirmed` | Weight funnel only | `I'm 18 or older` |

Someone under 18 never reaches the contact step, and the server refuses to forward that answer. A travel answer of `No` is still delivered to GoHighLevel, and the result page explains that treatment is in person in Boca Raton. It does not show the calendar.

Example body:

```json
{
  "first_name": "Alex",
  "email": "alex@example.com",
  "phone": "(561) 555-0100",
  "consent_sms_email": "no",
  "quiz_funnel": "energy",
  "quiz_variant": "neutral",
  "quiz_audience": "neutral",
  "quiz_angle": "energy",
  "quiz_duration": "A few years",
  "quiz_tried_self": "Diets, Supplements",
  "quiz_help_so_far": "Standard blood work",
  "quiz_goal": "Steady energy all day",
  "quiz_can_travel": "Yes"
}
```

## Booking

When `NEXT_PUBLIC_GHL_CALENDAR_EMBED_URL` is set, the result page embeds it for people who answered Yes or Maybe.

A **Schedule** event fires only when that embed posts a message whose `event`, `type`, `message`, or `action` is one of:

- `appointmentBooked`
- `bookingConfirmed`
- `calendar-booking`
- `Schedule`

The message has to come from the embed's own origin. Extra fields on the message are ignored and are not sent to Meta or Google.

## Ads

Only two conversion events exist: **Lead** (the check is completed and the result page opens) and **Schedule** (a booking message arrives).

They fire inside `/events/lead` and `/events/schedule`, so the address attached to the tag is those neutral paths. The health pages do not load the pixel or the Google tag. Events are sent with no parameters. The pixel's automatic configuration is turned off, and GA4 is configured with `send_page_view: false` and enhanced conversions off.

In the GA4 property, turn off enhanced measurement for forms and scrolls. Otherwise Google can collect field values from the check, which this site is built to avoid.

Do not add quiz answers, the funnel name, the audience (`quiz_variant`), or health details to event parameters, page addresses, or query strings. Women's and men's ads use their own landing URLs. The pixel and Google tag are not loaded on those pages.
