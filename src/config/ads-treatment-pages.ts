import { treatmentPages, type TreatmentPage } from "./treatment-pages";
import type { AdsTreatmentPage } from "./ads-treatment-paths";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function replaceOffer(page: AdsTreatmentPage, title: string, next: { title?: string; body: string }) {
  const offer = page.offers.find((o) => o.title === title);
  if (!offer) throw new Error("Missing offer: " + title);
  offer.title = next.title ?? offer.title;
  offer.body = next.body;
}

function replaceFaq(page: AdsTreatmentPage, question: string, next: { question?: string; answer?: string }) {
  const faq = page.faqs.find((f) => f.question === question);
  if (!faq) throw new Error("Missing FAQ: " + question);
  faq.question = next.question ?? faq.question;
  faq.answer = next.answer ?? faq.answer;
}

/**
 * Ads-only variants of the client-approved treatment pages.
 * The original pages in treatmentPages stay unchanged.
 * slug keeps the original treatment so the form keeps the same audience.
 */
function base(page: TreatmentPage, path: AdsTreatmentPage["path"]): AdsTreatmentPage {
  return { ...clone(page), path };
}

const weightLoss = base(treatmentPages["medical-weight-loss"], "/personalized-weight-loss");
weightLoss.pageTag = "page-weight-loss-ads";
weightLoss.contentName = "page-weight-loss-ads";
weightLoss.metaDescription =
  "Medical weight loss tailored to you, including GLP-1 medications, physician-overseen care, and a first-month check-in with your concierge practitioner. For adults 18 and older. Start with a complimentary call with a staff member.";
replaceOffer(weightLoss, "Ongoing help, support, and management", {
  body: "Too many weight loss programs hand out GLP-1s with no ongoing help, support, or management. Here, Liz, your concierge practitioner, checks in with you frequently to make sure you reach your goals without risking your health, and our physician clears and oversees your plan from the start.",
});
replaceOffer(weightLoss, "A first-month check-in", {
  body: "If you're starting a GLP-1, your concierge practitioner checks in during your first month to see how you're responding and make sure your plan is right for you.",
});
replaceOffer(weightLoss, "GLP-1 options", {
  title: "GLP-1 medications",
  body: "We offer GLP-1 medications, with more than one option. Liz explains each one, and our physician clears you before treatment begins.",
});
delete weightLoss.trustNote;
weightLoss.approach[1] =
  "Many weight loss programs hand out GLP-1s with no ongoing help, support, or management. Without proper supervision, people can end up losing weight too fast or not at all, which can have a negative impact on the body.";
weightLoss.approach[2] =
  "That's why your concierge practitioner checks in during your first month of GLP-1 treatment, to see how you're responding and make sure your plan is right for you. Your concierge practitioner also supervises your plan appropriately over time, while our physician oversees your care.";
replaceFaq(weightLoss, "What happens in the first month of GLP-1 treatment?", {
  answer:
    "If you start GLP-1 treatment, your concierge practitioner checks in with you during the first month, talks through how you're responding, and makes sure your plan is right for you. If anything needs to change, our physician oversees the adjustment.",
});

const hormones = base(treatmentPages["hormone-health"], "/hormones");
hormones.pageTag = "page-hormones-ads";
hormones.contentName = "page-hormones-ads";
hormones.contactAudience = "neutral";
hormones.metaTitle = "Physician-Overseen Hormone Health";
hormones.title = "Hormone health, looked at in full.";
hormones.metaDescription =
  "Physician-overseen hormone health, with ongoing support from your concierge practitioner and a quarterly follow-up hormone panel. Start with a complimentary call with a staff member.";
hormones.sub =
  "Hormone support guided by your history and bloodwork, with your concierge practitioner supporting you over time. Start with a complimentary call with a staff member. No pressure.";
replaceOffer(hormones, "Ongoing supervision, not just a prescription", {
  title: "Ongoing supervision, not a one-time visit",
  body: "Too often, hormone care is a one-time visit with no ongoing help, support, or management. Here, Liz, your concierge practitioner, checks in with you and adjusts your plan with you over time, under the direct oversight of our physician.",
});
hormones.approach[1] =
  "Many places start hormone treatment and send you off with no ongoing help, support, or management. Without proper supervision, dosing can end up too high, too low, or never checked again.";
delete hormones.related;
replaceFaq(hormones, "Will I be prescribed something?", {
  question: "Will I start treatment right away?",
});

function hormoneAudiencePage(
  audience: "women" | "men",
  copy: { sub: string; approach: string; faqQuestion: string; faqAnswer: string },
): AdsTreatmentPage {
  const page: AdsTreatmentPage = {
    ...clone(hormones),
    path: audience === "women" ? "/hormones-women" : "/hormones-men",
  };
  const label = audience === "women" ? "Women" : "Men";
  const tag = "page-hormones-" + audience + "-ads";
  page.pageTag = tag;
  page.contentName = tag;
  page.contactAudience = audience;
  page.metaTitle = "Physician-Overseen Hormone Health for " + label;
  page.metaDescription =
    "Physician-overseen hormone health for " + audience + ", with ongoing support from your concierge practitioner and a quarterly follow-up hormone panel. Start with a complimentary call with a staff member.";
  page.eyebrow = "Hormone Health for " + label + " · Virtual or in-person care";
  page.title = "Hormone health for " + audience + ", looked at in full.";
  page.sub = copy.sub;
  page.approach[0] = copy.approach;
  page.faqs.push({ question: copy.faqQuestion, answer: copy.faqAnswer });
  return page;
}

const hormonesWomen = hormoneAudiencePage("women", {
  sub: "Hormone support for women, including during perimenopause and menopause, guided by your history and bloodwork, with your concierge practitioner supporting you over time. Start with a complimentary call with a staff member. No pressure.",
  approach:
    "Changes in sleep, energy, mood, or weight, along with hot flashes and cycle changes, can have more than one cause, and hormones are one part of the picture. Many women notice these changes during perimenopause and menopause.",
  faqQuestion: "Can I talk about perimenopause or menopause?",
  faqAnswer:
    "Yes. Liz, your concierge practitioner, will go through your symptoms, history, and goals with you one on one, under the direct oversight of our physician.",
});

const hormonesMen = hormoneAudiencePage("men", {
  sub: "Hormone support for men, including for low energy, lower drive, and brain fog, guided by your history and bloodwork, with your concierge practitioner supporting you over time. Start with a complimentary call with a staff member. No pressure.",
  approach:
    "Low energy, lower drive, brain fog, poor sleep, slower recovery, weight around the middle, and difficulty building or keeping muscle can have more than one cause, and hormones are one part of the picture.",
  faqQuestion: "Can I talk about low energy or brain fog?",
  faqAnswer:
    "Yes. Liz, your concierge practitioner, will go through your symptoms, history, and goals with you one on one, under the direct oversight of our physician.",
});

export const adsTreatmentPages = {
  weightLoss,
  hormones,
  hormonesWomen,
  hormonesMen,
};
