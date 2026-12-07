import type { LandingBase, LandingVariant, QuizConfig, QuizOption } from "@/lib/content";
import { howItWorks, sharedFaqs } from "@/config/site";

/**
 * Weight-loss funnel. Adults 18+ only.
 * Edit questions and options here. To add a "help so far" choice, add one
 * object to `weightLossHelpSoFarOptions`. The label is what the clinic sees
 * in GoHighLevel. The summary is the phrase used on the result page.
 *
 * Keep this page free of drug names, before/after claims, and promised pounds.
 */

export const weightLossHelpSoFarOptions: QuizOption[] = [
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
    value: "dietitian",
    label: "Dietitian or nutritionist",
    summary: "a dietitian or nutritionist",
  },
  {
    value: "weight-loss-program",
    label: "Weight-loss program",
    summary: "a weight-loss program",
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
  { value: "calorie-counting", label: "Calorie counting", summary: "calorie counting" },
  { value: "fasting", label: "Fasting", summary: "fasting" },
  { value: "workouts", label: "Workouts", summary: "workouts" },
  { value: "apps", label: "Apps or programs", summary: "apps or programs" },
  {
    value: "nothing-yet",
    label: "Nothing yet",
    summary: "nothing yet",
    exclusive: true,
  },
];

export const weightLossQuiz: QuizConfig = {
  id: "weight-loss",
  landingPath: "/weight-loss",
  quizPath: "/weight-loss/quiz",
  resultPath: "/weight-loss/result",
  durationLead: "You've been working on your weight for {duration}.",
  questions: [
    {
      id: "quiz_age_confirmed",
      prompt: "This consult is for adults 18 and older. Please confirm.",
      hint: "If you're under 18, we'll stop here. We won't ask for your details.",
      type: "single",
      options: [
        {
          value: "18_or_older",
          label: "I'm 18 or older",
          summary: "18 or older",
        },
        {
          value: "under_18",
          label: "I'm under 18",
          summary: "under 18",
          stops: true,
        },
      ],
    },
    {
      id: "quiz_duration",
      prompt: "How long have you been struggling with your weight?",
      type: "single",
      options: [
        { value: "few-months", label: "A few months", summary: "a few months" },
        { value: "few-years", label: "A few years", summary: "a few years" },
        {
          value: "adult-life",
          label: "Most of my adult life",
          summary: "most of your adult life",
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
      options: weightLossHelpSoFarOptions,
    },
    {
      id: "quiz_goal",
      prompt: "What would you most like to get back?",
      type: "single",
      options: [
        { value: "confidence", label: "Confidence", summary: "confidence" },
        { value: "energy", label: "Energy", summary: "your energy" },
        {
          value: "clothes",
          label: "Clothes fitting again",
          summary: "clothes that fit again",
        },
        { value: "healthy", label: "Feeling healthy", summary: "a healthy-feeling day" },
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

const weightVideo = {
  id: "hero-video",
  kind: "video" as const,
  label: "Placeholder for Liz's video",
};

const weightNotice = "For adults 18 and older.";

const stepTwo = "One-on-one with Liz, by video.";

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

export const weightLossPage: LandingBase = {
  id: "weight-loss",
  quizPath: "/weight-loss/quiz",
  reframe: {
    title: "This was never a willpower problem.",
    paragraphs: [
      "If another plan was the whole answer, you wouldn't still be looking.",
      "It sits in your sleep, stress, and history. A longer consult starts there.",
    ],
  },
  different: {
    lede: "A short visit hands you another plan. This one looks at why the last ones didn't fit.",
    points: [
      {
        title: "Time to actually talk",
        body: "Plan on about an hour, one on one. Room for the real week.",
      },
      {
        title: "Your story, not a template",
        body: "Routine, history, what you've tried, and what you want your days to feel like.",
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
    body: "Adults 18 and older can take the consult from home. Treatment happens at the clinic in Boca Raton, Florida, which works well for people within about a three-hour drive.",
  },
  finalCta: {
    title: "If the plans keep restarting, start with a real conversation.",
    body: "See if a consult makes sense. About two minutes. Adults 18 and older.",
  },
  faqs: [
    ...sharedFaqs,
    {
      question: "Is there an age requirement?",
      answer: "Yes. Adults 18 and older. Under 18, we stop before any contact details.",
    },
    {
      question: "What does a plan involve?",
      answer:
        "Liz looks at history, routine, sleep, stress, and labs if they make sense. Then she builds a medically supervised plan that may combine nutrition, lifestyle, and in-clinic care.",
    },
  ],
};

export const weightLossVariants: Record<LandingVariant["id"], LandingVariant> = {
  neutral: {
    id: "neutral",
    angle: "weight-loss",
    path: "/weight-loss",
    meta: {
      title: "When the diets were never the whole picture",
      description:
        "A physician-overseen virtual consult for adults 18 and older. Whole-picture weight care, with treatment in person in Boca Raton, Florida.",
    },
    eyebrow: "Weight · Physician-overseen care",
    title: "You've done the diets. Keto, calorie counting, the apps. And you're still stuck.",
    sub: "The diets and the apps worked for a while. A generic plan was never the whole picture.",
    notice: weightNotice,
    situationIntro: "A few situations we hear. Not a diagnosis.",
    situations: [
      "Monday keeps arriving with a new set of rules.",
      "A careful few weeks goes well. Then an ordinary week shows up.",
      "You want a conversation that starts with your week.",
    ],
    heroPhoto: "waitingRoom",
    carePhoto: "withPatient",
    images: [
      weightVideo,
    ],
    testimonials: [
      { id: "restart", slotLabel: "Placeholder · the restart" },
      { id: "template", slotLabel: "Placeholder · the template" },
      { id: "week", slotLabel: "Placeholder · the actual week" },
    ],
  },
  women: {
    id: "women",
    angle: "weight-loss",
    path: "/weight-loss/women",
    meta: {
      title: "When the diets stopped",
      description:
        "A physician-overseen virtual consult for women 18 and older. For when keto, counting, the apps, and the classes worked for a while, and then stopped.",
    },
    eyebrow: "Weight · Physician-overseen care",
    title: "You've done the diets. Keto, calorie counting, the apps, the classes.",
    sub: "It worked for a while. Then the cravings came back, and the effort stopped showing. People tell Liz, \"I've tried everything and nothing works.\"",
    notice: weightNotice,
    situationIntro: "A few things people tell Liz.",
    situations: [
      "You eat well, you move, and nothing changes.",
      "The cravings hit by 3pm no matter what you do.",
      "Every new plan works for a few weeks, then stops.",
    ],
    reframe: {
      title: "What your doctor calls normal isn't optimal. You still feel stuck.",
      paragraphs: [
        "You've tried the diets, the apps, the classes, training harder. A doctor said your labs were normal.",
        "Those can all be done, and the week can still feel stuck.",
      ],
    },
    different: {
      lede: "What you need is someone who looks at the whole picture. Including why the last plan stopped working.",
      points: [
        {
          title: "The full history",
          body: "Diet, sleep, stress, what has already been tried, and where the week actually stands.",
        },
        {
          title: "Comprehensive bloodwork",
          body: "A full panel, read against optimized ranges, so the plan isn't a guess.",
        },
        {
          title: "Root causes, usually more than one",
          body: "Hormone balance, blood sugar and insulin, inflammation, and nutrient and gut health. That's the picture behind steady energy across the day.",
        },
        {
          title: "Why it works",
          body: "One personalized, monitored plan addresses those drivers together, instead of one symptom at a time. That's why the last plan stopped working.",
        },
      ],
    },
    finalCta: {
      title: "If nothing has changed, start with a real conversation.",
      body: "See if a consult makes sense. About two minutes. Adults 18 and older.",
    },
    stepBodies: [
      "The full history first: diet, sleep, stress, what has already been tried, and where the week stands.",
      stepTwo,
      "Comprehensive bloodwork, read against optimized ranges, then one personalized, monitored plan for those drivers together. Many people notice steadier energy and fewer cravings first. In-clinic visits are in Boca Raton.",
    ],
    extraFaqs: [
      {
        question: "What does Liz test?",
        answer:
          "A comprehensive blood panel, including hormones, thyroid, metabolic, and nutrient markers, read against optimized ranges. Liz looks for the drivers together, usually more than one, then builds one personalized, monitored plan. Many people notice steadier energy and fewer cravings first. Labs are ordered when they make sense.",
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
      weightVideo,
    ],
    testimonials: [
      { id: "stopped", slotLabel: "Placeholder · it worked, then it stopped" },
      { id: "class", slotLabel: "Placeholder · the class" },
      { id: "ordinary", slotLabel: "Placeholder · an ordinary week" },
    ],
  },
  men: {
    id: "men",
    angle: "weight-loss",
    path: "/weight-loss/men",
    meta: {
      title: "The scale still won't move",
      description:
        "A physician-overseen virtual consult for men 18 and older. For when the diets are done and the scale still won't move.",
    },
    eyebrow: "Weight · Physician-overseen care",
    title: "You've done the diets. The scale still won't move.",
    sub: "You're putting in the effort. It still doesn't show. People tell Liz, \"I've tried everything and nothing works.\"",
    notice: weightNotice,
    situationIntro: "A few things people tell Liz.",
    situations: [
      "You train hard and eat clean. The scale doesn't move.",
      "The cravings win on the long days.",
      "Every strict plan works for a few weeks, then stops.",
    ],
    reframe: {
      title: "What your doctor calls normal isn't optimal. You still feel stuck.",
      paragraphs: [
        "You've tried the diets, the apps, the classes, training harder. A doctor said your labs were normal.",
        "Those can all be done, and drive and recovery can still lag the effort.",
      ],
    },
    different: {
      lede: "What you need is someone who looks at the whole picture. Including why the last plan stopped working.",
      points: [
        {
          title: "The full history",
          body: "Diet, training, sleep, stress, what has already been tried, and where the week actually stands.",
        },
        {
          title: "Comprehensive bloodwork",
          body: "A full panel, read against optimized ranges, so the plan isn't a guess.",
        },
        {
          title: "Root causes, usually more than one",
          body: "Hormone balance, blood sugar and insulin, inflammation, and nutrient and gut health. That's the picture behind drive, focus, and recovery.",
        },
        {
          title: "Why it works",
          body: "One personalized, monitored plan addresses those drivers together, instead of one symptom at a time. That's why the last plan stopped working.",
        },
      ],
    },
    finalCta: {
      title: "If the effort isn't showing up, start with a real conversation.",
      body: "See if a consult makes sense. About two minutes. Adults 18 and older.",
    },
    stepBodies: [
      "The full history first: diet, training, sleep, stress, what has already been tried, and where the week stands.",
      stepTwo,
      "Comprehensive bloodwork, read against optimized ranges, then one personalized, monitored plan for those drivers together. Many people notice steadier energy and better recovery first. In-clinic visits are in Boca Raton.",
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
      weightVideo,
    ],
    testimonials: [
      { id: "suit", slotLabel: "Placeholder · a long week of effort" },
      { id: "hangers", slotLabel: "Placeholder · the hangers that stay put" },
      { id: "rules", slotLabel: "Placeholder · a week of rules" },
    ],
  },
};
