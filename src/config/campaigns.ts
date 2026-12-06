import type { Faq, LandingVariant } from "@/lib/content";

const video = {
  id: "hero-video",
  kind: "video" as const,
  label: "Placeholder for Liz's video",
};

const labsFaq: Faq = {
  question: "What if my labs were normal?",
  answer:
    "Normal ranges are broad. Liz looks at the whole picture and what's driving how you feel. Labs are only ordered if they make sense.",
};

const adultNotice = "For adults 18 and older.";

export const dismissedVariants = {
  women: {
    id: "women",
    angle: "dismissed",
    path: "/dismissed-by-doctors/women",
    meta: {
      title: "Labs were normal. You still don't feel right",
      description:
        "A longer virtual consult with Liz in Boca Raton for women who were told the labs look normal and still don't feel like themselves.",
    },
    eyebrow: "Dismissed · Physician-overseen care",
    title: "Your labs came back normal. You still don't feel right.",
    sub: "Ten minutes in the office, then sent home. Still tired, and still without a real answer.",
    situationIntro: "A few situations from a short visit. Not a diagnosis.",
    situations: [
      "Work, the kids, and everyone else's schedule. The visit still lasted ten minutes.",
      "The business runs because you keep it running. The labs still came back normal.",
      "You look after everybody else. The appointment still ended with everything looks fine.",
    ],
    reframe: {
      title: "Normal on paper is not the whole picture.",
      paragraphs: [
        "A short visit can look at a few numbers and send you on.",
        "Routine, sleep, stress, and history deserve more than ten minutes.",
      ],
    },
    finalCta: {
      title: "If the labs were normal and the week still feels off, start here.",
      body: "See if a consult is the right next step. About two minutes.",
    },
    extraFaqs: [labsFaq],
    heroPhoto: "waitingRoom",
    carePhoto: "withWoman",
    images: [video],
    testimonials: [
      { id: "visit", slotLabel: "Placeholder · the ten-minute visit" },
      { id: "labs", slotLabel: "Placeholder · labs that looked normal" },
      { id: "week", slotLabel: "Placeholder · the week after" },
    ],
  },
  men: {
    id: "men",
    angle: "dismissed",
    path: "/dismissed-by-doctors/men",
    meta: {
      title: "Labs were normal. You still don't feel right",
      description:
        "A longer virtual consult with Liz in Boca Raton for men who were told the labs look normal and still don't feel like themselves.",
    },
    eyebrow: "Dismissed · Physician-overseen care",
    title: "Your labs came back normal. You still don't feel right.",
    sub: "Long hours, a ten-minute visit, and still no real answer.",
    situationIntro: "A few situations from a short visit. Not a diagnosis.",
    situations: [
      "Long hours to provide for the family, then a visit that lasted ten minutes.",
      "The business needs you sharp. The labs still came back normal.",
      "You get on with it. The appointment still ended without an answer.",
    ],
    reframe: {
      title: "Normal on paper is not the whole picture.",
      paragraphs: [
        "A short visit can check a few numbers and send you back to the long day.",
        "Sleep, stress, routine, and history deserve more than ten minutes.",
      ],
    },
    finalCta: {
      title: "If the labs were normal and the days still feel off, start here.",
      body: "See if a consult is the right next step. About two minutes.",
    },
    extraFaqs: [labsFaq],
    heroPhoto: "waitingRoom",
    carePhoto: "withMan",
    images: [video],
    testimonials: [
      { id: "hours", slotLabel: "Placeholder · the long hours" },
      { id: "labs", slotLabel: "Placeholder · labs that looked normal" },
      { id: "sharp", slotLabel: "Placeholder · showing up sharp" },
    ],
  },
} as const satisfies Record<"women" | "men", LandingVariant>;

export const brainFogVariants = {
  women: {
    id: "women",
    angle: "brain-fog",
    path: "/brain-fog/women",
    meta: {
      title: "Rereading the same email",
      description:
        "A physician-overseen virtual consult with Liz for women near Boca Raton who are rereading the same email and losing words mid-sentence.",
    },
    eyebrow: "Focus · Physician-overseen care",
    title: "Rereading the same email three times isn't normal.",
    sub: "Losing a word mid-sentence. Walking into a room and forgetting why.",
    situationIntro: "A few situations from a full day. Not a diagnosis.",
    situations: [
      "The household and the career used to stay in the air. The same email now takes three reads.",
      "People at work still come for the answer. The words don't come as fast.",
      "Birthdays, appointments, names. They used to stick.",
    ],
    reframe: {
      title: "Rereading the same line is not a character flaw.",
      paragraphs: [
        "More coffee and more sleep often don't clear it.",
        "Sleep, stress, and what a quick checkup skipped deserve a longer look.",
      ],
    },
    finalCta: {
      title: "If the same email takes three reads, start with a conversation.",
      body: "See if a consult is the right next step. About two minutes.",
    },
    extraFaqs: [labsFaq],
    heroPhoto: "waitingRoom",
    carePhoto: "withWoman",
    images: [video],
    testimonials: [
      { id: "email", slotLabel: "Placeholder · the same email" },
      { id: "words", slotLabel: "Placeholder · mid-sentence" },
      { id: "rooms", slotLabel: "Placeholder · walking into a room" },
    ],
  },
  men: {
    id: "men",
    angle: "brain-fog",
    path: "/brain-fog/men",
    meta: {
      title: "When the names stop sticking",
      description:
        "A physician-overseen virtual consult with Liz for men near Boca Raton who need a clear head through long days and big decisions.",
    },
    eyebrow: "Focus · Physician-overseen care",
    title: "The name, the number, the next decision. They aren't sticking.",
    sub: "Long days, and a clear head is how the work gets done.",
    situationIntro: "A few situations from long days. Not a diagnosis.",
    situations: [
      "Every big decision still lands on you. The same email takes three reads.",
      "Names and numbers used to stick. Lately they don't.",
      "A long day still needs a clear head, at work and at home.",
    ],
    reframe: {
      title: "Losing the thread is not a character flaw.",
      paragraphs: [
        "More coffee rarely gives the clear head a long day needs.",
        "Sleep, stress, and history deserve more than a quick look.",
      ],
    },
    finalCta: {
      title: "If the next decision won't come into focus, start with a conversation.",
      body: "See if a consult is the right next step. About two minutes.",
    },
    extraFaqs: [labsFaq],
    heroPhoto: "waitingRoom",
    carePhoto: "withMan",
    images: [video],
    testimonials: [
      { id: "decision", slotLabel: "Placeholder · the next decision" },
      { id: "names", slotLabel: "Placeholder · names and numbers" },
      { id: "day", slotLabel: "Placeholder · the long day" },
    ],
  },
} as const satisfies Record<"women" | "men", LandingVariant>;

export const clothesVariants = {
  women: {
    id: "women",
    angle: "clothes-not-fitting",
    path: "/clothes-not-fitting/women",
    meta: {
      title: "Half the closet stays on the hanger",
      description:
        "A physician-overseen virtual consult for women 18 and older, when the same few outfits are the ones that still feel okay.",
    },
    eyebrow: "Clothes · Physician-overseen care",
    title: "Half the closet stays on the hanger.",
    sub: "Date night, the family event, the morning before work. The same few things still feel okay.",
    notice: adultNotice,
    situationIntro: "A few situations from the closet and the calendar. Not a diagnosis.",
    situations: [
      "Getting ready for date night used to be the easy part.",
      "A family event is on the calendar, and the outfit question comes first.",
      "Walking into work used to feel simple in what you had on.",
    ],
    reframe: {
      title: "This was never a willpower problem.",
      paragraphs: [
        "The diets, the apps, and the gym may have worked for a while, and then stopped.",
        "Sleep, stress, and history belong in the next conversation.",
      ],
    },
    finalCta: {
      title: "If half the closet stays on the hanger, start with a real conversation.",
      body: "See if a consult makes sense. About two minutes. Adults 18 and older.",
    },
    heroPhoto: "waitingRoom",
    carePhoto: "withWoman",
    images: [video],
    testimonials: [
      { id: "date", slotLabel: "Placeholder · date night" },
      { id: "event", slotLabel: "Placeholder · the family event" },
      { id: "work", slotLabel: "Placeholder · the morning before work" },
    ],
  },
  men: {
    id: "men",
    angle: "clothes-not-fitting",
    path: "/clothes-not-fitting/men",
    meta: {
      title: "The suit doesn't fit the way it used to",
      description:
        "A physician-overseen virtual consult for men 18 and older, when the suit for the wedding stays on the hanger.",
    },
    eyebrow: "Clothes · Physician-overseen care",
    title: "Half the closet stays on the hanger.",
    sub: "The suit for the wedding doesn't fit the way it used to.",
    notice: adultNotice,
    situationIntro: "A few situations from closets and calendars. Not a diagnosis.",
    situations: [
      "The wedding is on the calendar. The suit from last time stays on the hanger.",
      "Whatever was clean used to feel fine. Now the same few things get worn.",
      "Eating the way you used to doesn't land the same.",
    ],
    reframe: {
      title: "This was never a willpower problem.",
      paragraphs: [
        "The diets and the gym may have worked for a while, and then stopped.",
        "Sleep, stress, and the week you live belong in the conversation.",
      ],
    },
    finalCta: {
      title: "If the suit stays on the hanger, start with a real conversation.",
      body: "See if a consult makes sense. About two minutes. Adults 18 and older.",
    },
    heroPhoto: "waitingRoom",
    carePhoto: "withMan",
    images: [video],
    testimonials: [
      { id: "suit", slotLabel: "Placeholder · the suit for the wedding" },
      { id: "clean", slotLabel: "Placeholder · whatever was clean" },
      { id: "week", slotLabel: "Placeholder · the week as it is" },
    ],
  },
} as const satisfies Record<"women" | "men", LandingVariant>;
