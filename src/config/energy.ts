import { followUpLandingStepLine } from "@/config/follow-up";
import type { LandingBase, LandingVariant, QuizConfig, QuizOption } from "@/lib/content";
import { howItWorks, sharedFaqs } from "@/config/site";

/**
 * Energy funnel.
 * Edit questions and options here. To add a "help so far" choice, add one
 * object to `energyHelpSoFarOptions`. The label is what the clinic sees in
 * GoHighLevel. The summary is the phrase used on the result page.
 */

export const energyHelpSoFarOptions: QuizOption[] = [
  {
    value: "standard-blood-work",
    label: "Standard blood work",
    summary: "standard blood work",
  },
  {
    value: "seen-my-doctor",
    label: "Seen my doctor",
    summary: "a visit with your doctor",
  },
  {
    value: "seen-a-specialist",
    label: "Seen a specialist",
    summary: "a visit with a specialist",
  },
  {
    value: "health-coach",
    label: "Health coach or nutritionist",
    summary: "a health coach or nutritionist",
  },
  {
    value: "none-yet",
    label: "None yet",
    summary: "none yet",
    exclusive: true,
  },
];

const triedOptions: QuizOption[] = [
  { value: "diets", label: "Diets", summary: "diets" },
  { value: "fasting", label: "Fasting", summary: "fasting" },
  { value: "workouts", label: "Workouts", summary: "workouts" },
  {
    value: "sleep-schedule",
    label: "Changing my sleep schedule",
    summary: "changing your sleep schedule",
  },
  { value: "supplements", label: "Supplements", summary: "supplements" },
  {
    value: "cutting-caffeine-sugar",
    label: "Cutting caffeine or sugar",
    summary: "cutting caffeine or sugar",
  },
  {
    value: "nothing-yet",
    label: "Nothing yet",
    summary: "nothing yet",
    exclusive: true,
  },
];

export const energyQuiz: QuizConfig = {
  id: "energy",
  landingPath: "/energy",
  quizPath: "/energy/quiz",
  resultPath: "/energy/result",
  durationLead: "You've been feeling drained for {duration}.",
  questions: [
    {
      id: "quiz_duration",
      prompt: "How long have you been feeling tired or drained?",
      type: "single",
      options: [
        { value: "few-months", label: "A few months", summary: "a few months" },
        { value: "few-years", label: "A few years", summary: "a few years" },
        {
          value: "as-long-as",
          label: "As long as I can remember",
          summary: "as long as you can remember",
        },
      ],
    },
    {
      id: "quiz_tried_self",
      prompt: "What have you tried on your own?",
      hint: "Choose all that apply.",
      type: "multi",
      options: triedOptions,
    },
    {
      id: "quiz_help_so_far",
      prompt: "What help have you had so far?",
      hint: "Choose all that apply.",
      type: "multi",
      options: energyHelpSoFarOptions,
    },
    {
      id: "quiz_goal",
      prompt: "What would you most like to get back?",
      type: "single",
      options: [
        {
          value: "steady-energy",
          label: "Steady energy all day",
          summary: "steady energy all day",
        },
        {
          value: "focus",
          label: "Focus and a clear head",
          summary: "focus and a clear head",
        },
        { value: "sleep", label: "Better sleep", summary: "better sleep" },
        {
          value: "myself",
          label: "Feeling like myself again",
          summary: "to feel like yourself again",
        },
        {
          value: "other",
          label: "Other",
          summary: "something you'd rather say in your own words",
        },
      ],
    },
    {
      id: "quiz_can_travel",
      prompt: "Can you travel to Boca Raton, FL for in-person treatment?",
      hint: "The consult itself is virtual. Treatment visits are in person.",
      type: "single",
      options: [
        { value: "yes", label: "Yes", summary: "yes" },
        { value: "maybe", label: "Maybe", summary: "maybe" },
        { value: "no", label: "No", summary: "no" },
      ],
    },
  ],
};

const stepTwo = followUpLandingStepLine();

const costFaq = {
  question: "What does the consult cost?",
  answer:
    "The consult is $150 and virtual. Your $150 goes toward any treatment or bloodwork if you move ahead.",
};

const virtualFaq = {
  question: "Is the consult virtual?",
  answer:
    "Yes. You meet Liz one on one by video. In-clinic visits are in Boca Raton, FL, best within about a three-hour drive.",
};

const energyVideo = {
  id: "hero-video",
  kind: "video" as const,
  label: "Placeholder for Liz's video",
};

export const energyPage: LandingBase = {
  id: "energy",
  quizPath: "/energy/quiz",
  reframe: {
    title: "Running on empty is not a character flaw.",
    paragraphs: [
      "More sleep and another supplement often don't touch the afternoon crash.",
      "It lives in your routine and history. That deserves more than a few minutes.",
    ],
  },
  different: {
    lede: "Most visits are built to be short. This one is built to be thorough.",
    points: [
      {
        title: "Time to actually talk",
        body: "Plan on about an hour, one on one. Not a rushed slot.",
      },
      {
        title: "Your story, not a template",
        body: "Routine, history, what you've tried, and what you want back.",
      },
      {
        title: "Labs when they earn a place",
        body: "Only if they make sense for you. Billed based on what's needed.",
      },
      {
        title: "A plan built around you",
        body: "A physician-overseen plan from Liz. Treatment is in person in Boca Raton.",
      },
    ],
  },
  steps: howItWorks.map((step) => ({ ...step })),
  visit: {
    title: "Virtual first. In person in Boca Raton.",
    body: "You can take the consult from home. Treatment happens at the clinic in Boca Raton, Florida, which works well for people within about a three-hour drive.",
  },
  finalCta: {
    title: "If the afternoon crash has become the plan, start with a conversation.",
    body: "See if a consult is the right next step. About two minutes.",
  },
  faqs: sharedFaqs,
};

const neutralSituations = [
  "By mid-afternoon you're bargaining for one more coffee.",
  "The night was long enough. The morning still starts in a fog.",
  "A new routine, and the 3pm crash is back a few weeks later.",
];

export const energyVariants: Record<LandingVariant["id"], LandingVariant> = {
  neutral: {
    id: "neutral",
    angle: "energy",
    path: "/energy",
    meta: {
      title: "Tired of the 3pm crash",
      description:
        "A physician-overseen virtual consult for busy adults near Boca Raton who are tired of running on coffee, earlier nights, and another round of supplements.",
    },
    eyebrow: "Energy · Physician-overseen care",
    title: "You shouldn't be crashing at 3pm every day.",
    sub: "Coffee gets you through the day. You still wake up exhausted.",
    situationIntro: "A few situations we hear. Not a diagnosis.",
    situations: neutralSituations,
    heroPhoto: "waitingRoom",
    carePhoto: "withPatient",
    images: [
      energyVideo,
    ],
    testimonials: [
      { id: "afternoon", slotLabel: "Placeholder · the afternoon" },
      { id: "morning", slotLabel: "Placeholder · the morning" },
      { id: "calendar", slotLabel: "Placeholder · a full calendar" },
    ],
  },
  women: {
    id: "women",
    angle: "energy",
    path: "/energy/women",
    meta: {
      title: "Tired of the 3pm crash",
      description:
        "A physician-overseen virtual consult for women near Boca Raton who are getting through the drop-off, the meetings, and dinner on coffee.",
    },
    eyebrow: "Energy · Physician-overseen care",
    title: "You shouldn't be crashing at 3pm every day.",
    sub: "Coffee for the drop-off, the meetings, and dinner. A full night, and you still wake up tired.",
    situationIntro: "A few things that might sound familiar.",
    situations: [
      "You sleep a full night and still wake up tired.",
      "Coffee gets you through drop-off, meetings and dinner.",
      "By 3pm, you're done.",
    ],
    reframe: {
      title: "What your doctor calls normal isn't optimal. You still feel stuck.",
      paragraphs: [
        "You've tried more sleep, more coffee, and supplements. A doctor said your labs were normal.",
        "Those steps can all be done, and the 3pm crash can still be there.",
      ],
    },
    different: {
      lede: "What you need is someone who looks at the whole picture. Including why the crash keeps coming back.",
      points: [
        {
          title: "The full history",
          body: "Diet, sleep, stress, and what has already been tried, before anyone guesses.",
        },
        {
          title: "Comprehensive bloodwork",
          body: "A full panel, read against optimized ranges, so the plan isn't a guess.",
        },
        {
          title: "Root causes, usually more than one",
          body: "Thyroid and hormone balance, iron and vitamin levels, blood-sugar swings, and stress and sleep.",
        },
        {
          title: "Why it works",
          body: "One personalized, monitored plan addresses those drivers together, instead of one symptom at a time. That's why the crash keeps coming back.",
        },
      ],
    },
    finalCta: {
      title: "If the afternoons keep crashing, start with a conversation.",
      body: "See if a consult makes sense. About two minutes.",
    },
    stepBodies: [
      "The full history first: diet, sleep, stress, and what has already been tried.",
      stepTwo,
      "Comprehensive bloodwork, read against optimized ranges, then one personalized, monitored plan for those drivers together. Many people notice steadier afternoons first. In-clinic visits are in Boca Raton.",
    ],
    extraFaqs: [
      {
        question: "What does Liz test?",
        answer:
          "A comprehensive blood panel, including hormones, thyroid, metabolic, and nutrient markers, read against optimized ranges. Liz looks for the drivers together, usually more than one, then builds one personalized, monitored plan. Many people notice steadier energy first. Labs are ordered when they make sense.",
      },
      {
        question: "Where are in-clinic visits?",
        answer: "In Boca Raton, FL. Best within about a three-hour drive. The consult itself is by video.",
      },
    ],
    faqOverrides: [costFaq, virtualFaq],
    omitFaqs: ["Where is treatment?"],
    heroPhoto: "waitingRoom",
    carePhoto: "withWoman",
    images: [
      energyVideo,
    ],
    testimonials: [
      { id: "dropoff", slotLabel: "Placeholder · school mornings" },
      { id: "workday", slotLabel: "Placeholder · the workday" },
      { id: "dinner", slotLabel: "Placeholder · after dinner" },
    ],
  },
  men: {
    id: "men",
    angle: "energy",
    path: "/energy/men",
    meta: {
      title: "Running on fumes by mid-afternoon",
      description:
        "A physician-overseen virtual consult for men near Boca Raton who are running on fumes by mid-afternoon, with long hours and people counting on them.",
    },
    eyebrow: "Energy · Physician-overseen care",
    title: "Running on fumes by mid-afternoon?",
    sub: "Long hours, coffee to stay sharp, and a full night that still doesn't bring the drive back. People tell Liz, \"I'm exhausted no matter how much I sleep.\"",
    situationIntro: "A few things people tell Liz.",
    situations: [
      "You sleep, and you still wake up running on empty.",
      "Coffee is doing the job sleep used to do.",
      "By mid-afternoon, focus is gone.",
    ],
    reframe: {
      title: "What your doctor calls normal isn't optimal. You still feel stuck.",
      paragraphs: [
        "You've tried more sleep, more coffee, and supplements. A doctor said your labs were normal.",
        "Those steps can all be done, and focus can still be gone by mid-afternoon.",
      ],
    },
    different: {
      lede: "What you need is someone who looks at the whole picture. Including why the crash keeps coming back.",
      points: [
        {
          title: "The full history",
          body: "Diet, sleep, stress, long hours, and what has already been tried, before anyone guesses.",
        },
        {
          title: "Comprehensive bloodwork",
          body: "A full panel, read against optimized ranges, so the plan isn't a guess.",
        },
        {
          title: "Root causes, usually more than one",
          body: "Thyroid and hormone balance, iron and vitamin levels, blood-sugar swings, and stress and sleep. That's the picture behind drive, focus, and recovery.",
        },
        {
          title: "Why it works",
          body: "One personalized, monitored plan addresses those drivers together, instead of one symptom at a time. That's why the crash keeps coming back.",
        },
      ],
    },
    finalCta: {
      title: "If focus fades by mid-afternoon, start with a conversation.",
      body: "See if a consult makes sense. About two minutes.",
    },
    stepBodies: [
      "The full history first: diet, sleep, stress, long hours, and what has already been tried.",
      stepTwo,
      "Comprehensive bloodwork, read against optimized ranges, then one personalized, monitored plan for those drivers together. Many people notice steadier afternoons and better recovery first. In-clinic visits are in Boca Raton.",
    ],
    extraFaqs: [
      {
        question: "What does Liz test?",
        answer:
          "A comprehensive blood panel, including hormones, thyroid, metabolic, and nutrient markers, read against optimized ranges. Liz looks for the drivers together, usually more than one, then builds one personalized, monitored plan. Many people notice steadier energy and better recovery first. Labs are ordered when they make sense.",
      },
      {
        question: "Where are in-clinic visits?",
        answer: "In Boca Raton, FL. Best within about a three-hour drive. The consult itself is by video.",
      },
    ],
    faqOverrides: [costFaq, virtualFaq],
    omitFaqs: ["Where is treatment?"],
    heroPhoto: "waitingRoom",
    carePhoto: "withMan",
    images: [
      energyVideo,
    ],
    testimonials: [
      { id: "long-day", slotLabel: "Placeholder · the long day" },
      { id: "sharp", slotLabel: "Placeholder · showing up sharp" },
      { id: "evening", slotLabel: "Placeholder · the evening after" },
    ],
  },
};
