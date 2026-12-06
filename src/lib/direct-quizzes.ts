import type { DirectQuiz, DirectQuizOption } from "@/lib/direct-quiz";

function one(id: string, label: string, type: string, points = 2): DirectQuizOption {
  return { id, label, points: { [type]: points } };
}

function mix(id: string, label: string, a: string, b: string): DirectQuizOption {
  return { id, label, points: { [a]: 1, [b]: 1 } };
}

const note = "Takes about 30 seconds";

export const energyWomenQuiz = {
  id: "energy-women",
  angle: "energy",
  audience: "women",
  path: "/quiz/energy",
  resultPath: "/quiz/energy/result",
  eyebrow: "Energy",
  typeLead: "your energy reset type is",
  defaultHook: "reset",
  hooks: {
    reset: { id: "reset", title: "Find your energy reset type", note },
    steady: { id: "steady", title: "Find the reset that fits your week", note },
  },
  experiment: {
    id: "energy-women-direct-quiz",
    active: false,
    split: "50/50",
    controlPath: "/energy/women",
    challengerPath: "/quiz/energy",
    hookParam: "hook",
    variantParam: "variant",
  },
  outcomes: [
    {
      id: "running-on-empty",
      name: "The Running-On-Empty Achiever",
      badge: "sun",
      insights: [
        "Your week is already full, so a plan has to fit inside it.",
        "You want something built for your calendar, not a generic list.",
        "You're looking for a reset you can keep while you keep showing up.",
      ],
    },
    {
      id: "restless-rester",
      name: "The Restless Rester",
      badge: "moon",
      insights: [
        "Time off isn't landing, and you want rest that's on purpose.",
        "A quiet, one-on-one conversation fits better than a packed script.",
        "You want a plan that protects the pause, not one that fills it.",
      ],
    },
    {
      id: "ready-rebuilder",
      name: "The Ready Rebuilder",
      badge: "sprout",
      insights: [
        "You're ready to rebuild the week around what matters to you.",
        "You want a personal plan, and you'll make room for it.",
        "A first conversation should leave you with a next step you can use.",
      ],
    },
  ],
  questions: [
    {
      id: "weekday",
      prompt: "What does a regular weekday look like?",
      options: [
        one("stacked", "Stacked from morning to evening.", "running-on-empty"),
        one("mind", "I keep space, but my mind stays on.", "restless-rester"),
        one("rebuild", "I'm rebuilding the week on purpose.", "ready-rebuilder"),
        mix("flex", "It changes, and I want a plan that flexes.", "running-on-empty", "ready-rebuilder"),
      ],
    },
    {
      id: "feel",
      prompt: "What do you want the next few weeks to feel like?",
      options: [
        one("steady", "Steady, even with a full calendar.", "running-on-empty"),
        one("rested", "Rested when I'm off the clock.", "restless-rester"),
        one("rebuilt", "Rebuilt around a routine I chose.", "ready-rebuilder"),
        mix("simpler", "Simpler, with fewer plates spinning.", "restless-rester", "ready-rebuilder"),
      ],
    },
    {
      id: "time",
      prompt: "How much time can a new routine take?",
      options: [
        one("pockets", "Small pockets between what's already booked.", "running-on-empty"),
        one("window", "A protected window so I can switch off.", "restless-rester"),
        one("room", "I'll make room for a plan built for me.", "ready-rebuilder"),
        mix("small", "A small start, then more if it fits.", "running-on-empty", "ready-rebuilder"),
      ],
    },
    {
      id: "plan",
      prompt: "What kind of plan do you want?",
      options: [
        one("personal", "One built around my schedule, not a generic list.", "ready-rebuilder"),
        one("steps", "A few clear steps that don't take over my week.", "running-on-empty"),
        one("purpose", "A way to rest on purpose, not by accident.", "restless-rester"),
        mix("adjust", "A first pass I can adjust with Liz.", "restless-rester", "ready-rebuilder"),
      ],
    },
    {
      id: "conversation",
      prompt: "How should the first conversation go?",
      options: [
        one("video-day", "By video, from wherever my day already is.", "running-on-empty"),
        one("video-quiet", "By video, somewhere quiet, so I can talk.", "restless-rester"),
        one("virtual-first", "Virtual first. In-clinic care in Boca Raton only if it fits.", "ready-rebuilder"),
        mix("either", "Either way, as long as it's one-on-one with Liz.", "running-on-empty", "ready-rebuilder"),
      ],
    },
    {
      id: "invest",
      prompt: "How ready are you to invest in yourself?",
      options: [
        one("ready", "Ready to put time and money into a plan that's mine.", "ready-rebuilder"),
        one("busy", "I can invest if it fits a busy week.", "running-on-empty"),
        one("rest", "I want to invest in rest that actually sticks.", "restless-rester"),
        mix("consult-first", "I want the $150 consult before I decide on more.", "restless-rester", "ready-rebuilder"),
      ],
    },
    {
      id: "worth",
      prompt: "What would make this worth it?",
      options: [
        one("left", "Finishing the day with something left.", "running-on-empty"),
        one("off", "Time off that feels like time off.", "restless-rester"),
        one("keep", "A routine I chose and can keep.", "ready-rebuilder"),
        mix("next", "A clear next step after one talk with Liz.", "running-on-empty", "ready-rebuilder"),
      ],
    },
  ],
} as const satisfies DirectQuiz;

export const energyMenQuiz = {
  id: "energy-men",
  angle: "energy",
  audience: "men",
  path: "/quiz/energy/men",
  resultPath: "/quiz/energy/men/result",
  eyebrow: "Energy",
  typeLead: "your energy reset type is",
  defaultHook: "week",
  hooks: {
    week: { id: "week", title: "Find a reset for a full week", note },
  },
  experiment: {
    id: "energy-men-direct-quiz",
    active: false,
    split: "50/50",
    controlPath: "/energy/men",
    challengerPath: "/quiz/energy/men",
    hookParam: "hook",
    variantParam: "variant",
  },
  outcomes: [
    {
      id: "full-calendar",
      name: "The Full-Calendar Driver",
      badge: "sun",
      insights: [
        "Your days are already booked, so a plan has to fit the work.",
        "You want clear steps, not a generic list.",
        "You're looking for a reset you can keep while the calendar stays full.",
      ],
    },
    {
      id: "off-switch",
      name: "The Off Switch",
      badge: "moon",
      insights: [
        "The work can end, and your head still stays on.",
        "You want a real off switch, not leftover time.",
        "A plan for you has to protect that line, or it won't stick.",
      ],
    },
    {
      id: "week-rebuilder",
      name: "The Week Rebuilder",
      badge: "sprout",
      insights: [
        "You're ready to rebuild how the week runs.",
        "You want a plan that's yours, and you'll make room for it.",
        "One conversation should leave you with a next step you can use.",
      ],
    },
  ],
  questions: [
    {
      id: "workday",
      prompt: "What does a normal workday look like?",
      options: [
        one("stacked", "Back to back from the time I start until I stop.", "full-calendar"),
        one("on", "I finish the work, then I can't switch it off.", "off-switch"),
        one("rebuild", "I'm rebuilding how the week runs.", "week-rebuilder"),
        mix("shifts", "It shifts, and I need a plan that can shift with it.", "full-calendar", "week-rebuilder"),
      ],
    },
    {
      id: "want",
      prompt: "What do you want the next stretch of weeks to feel like?",
      options: [
        one("steady", "Steady through a packed schedule.", "full-calendar"),
        one("off", "Actually off when the work is done.", "off-switch"),
        one("kept", "Rebuilt around a routine I can keep.", "week-rebuilder"),
        mix("simpler", "Simpler, with fewer loose ends.", "off-switch", "week-rebuilder"),
      ],
    },
    {
      id: "time",
      prompt: "How much time can you give a new routine?",
      options: [
        one("blocks", "Small blocks between what's already booked.", "full-calendar"),
        one("window", "A set window so I can shut the day down.", "off-switch"),
        one("room", "I'll make room if the plan is worth it.", "week-rebuilder"),
        mix("small", "Start small, then add only what sticks.", "full-calendar", "week-rebuilder"),
      ],
    },
    {
      id: "plan",
      prompt: "What kind of plan are you after?",
      options: [
        one("fit", "One that fits my schedule, not a generic list.", "week-rebuilder"),
        one("steps", "A few clear steps that don't take over the week.", "full-calendar"),
        one("shut", "A way to shut the day down on purpose.", "off-switch"),
        mix("adjust", "A first pass I can adjust with Liz.", "off-switch", "week-rebuilder"),
      ],
    },
    {
      id: "talk",
      prompt: "Where should that first conversation happen?",
      options: [
        one("video-day", "By video, from wherever the day already is.", "full-calendar"),
        one("quiet", "By video, somewhere quiet, so I can talk straight.", "off-switch"),
        one("virtual-first", "Virtual first. In-clinic care in Boca Raton only if it fits.", "week-rebuilder"),
        mix("either", "Either way, as long as it's one on one with Liz.", "full-calendar", "week-rebuilder"),
      ],
    },
    {
      id: "invest",
      prompt: "How ready are you to put something into this?",
      options: [
        one("ready", "Ready to put time and money into a plan that's mine.", "week-rebuilder"),
        one("busy", "I can invest if it fits a busy week.", "full-calendar"),
        one("switch", "I want to invest in switching off and keeping it.", "off-switch"),
        mix("consult-first", "I want the $150 consult before I decide on more.", "off-switch", "week-rebuilder"),
      ],
    },
    {
      id: "worth",
      prompt: "What has to be true for this to be worth your time?",
      options: [
        one("left", "Finishing the day with something left.", "full-calendar"),
        one("off", "Time off that actually feels off.", "off-switch"),
        one("keep", "A routine I chose and can keep.", "week-rebuilder"),
        mix("next", "A clear next step from one talk with Liz.", "full-calendar", "week-rebuilder"),
      ],
    },
  ],
} as const satisfies DirectQuiz;

export const weightWomenQuiz = {
  id: "weight-loss-women",
  angle: "weight-loss",
  audience: "women",
  path: "/quiz/weight-loss/women",
  resultPath: "/quiz/weight-loss/women/result",
  eyebrow: "Weight",
  typeLead: "your plan type is",
  defaultHook: "week",
  hooks: {
    week: { id: "week", title: "Find a plan that fits your real week", note },
  },
  experiment: {
    id: "weight-loss-women-direct-quiz",
    active: false,
    split: "50/50",
    controlPath: "/weight-loss/women",
    challengerPath: "/quiz/weight-loss/women",
    hookParam: "hook",
    variantParam: "variant",
  },
  outcomes: [
    {
      id: "steady-keeper",
      name: "The Steady Keeper",
      badge: "sun",
      insights: [
        "Your week is full, and the routine is the first thing to slip.",
        "You want a plan that fits real days, not a generic list.",
        "Accountability with Liz has to be something you can actually keep.",
      ],
    },
    {
      id: "fresh-start",
      name: "The Fresh Start",
      badge: "moon",
      insights: [
        "You want this plan to be personal, not another generic list.",
        "You want someone to stay accountable to while you build it.",
        "A first conversation should leave you with a next step you can use.",
      ],
    },
    {
      id: "at-home",
      name: "The At-Home Builder",
      badge: "sprout",
      insights: [
        "You want to feel at home in your body, without a harsh push.",
        "You want a steady routine, not an all-or-nothing sprint.",
        "Liz builds the plan with you, one on one.",
      ],
    },
  ],
  questions: [
    {
      id: "week",
      prompt: "What does a regular week ask of you?",
      options: [
        one("plates", "I keep a lot moving, and the routine slips.", "steady-keeper"),
        one("over", "I start strong, then the week takes over.", "fresh-start"),
        one("building", "I'm building a routine I can actually keep.", "at-home"),
        mix("flex", "It changes, and I want a plan that can flex.", "steady-keeper", "at-home"),
      ],
    },
    {
      id: "want",
      prompt: "What do you want from the next stretch?",
      options: [
        one("energy", "Steady energy through a full week.", "steady-keeper"),
        one("personal", "A personal plan, with someone to stay accountable to.", "fresh-start"),
        one("home", "To feel at home in my body.", "at-home"),
        mix("simple", "A simpler routine I don't have to restart.", "fresh-start", "at-home"),
      ],
    },
    {
      id: "support",
      prompt: "How do you want support to work?",
      options: [
        one("checkins", "Short check-ins that fit between what's already booked.", "steady-keeper"),
        one("mine", "A plan built for me, not a generic list.", "fresh-start"),
        one("liz", "Accountability with Liz, one on one.", "at-home"),
        mix("small", "A small start I can build on.", "steady-keeper", "fresh-start"),
      ],
    },
    {
      id: "time",
      prompt: "How much time can a new routine take?",
      options: [
        one("pockets", "Small pockets in a full week.", "steady-keeper"),
        one("room", "I'll make room for a plan that's mine.", "fresh-start"),
        one("rhythm", "A steady rhythm, not an all-or-nothing push.", "at-home"),
        mix("keep", "Start small, then keep only what fits.", "steady-keeper", "at-home"),
      ],
    },
    {
      id: "talk",
      prompt: "How should the first conversation go?",
      options: [
        one("video-day", "By video, from wherever my day already is.", "steady-keeper"),
        one("honest", "By video, so I can talk through the week honestly.", "fresh-start"),
        one("virtual-first", "Virtual first. In-clinic care in Boca Raton only if it fits.", "at-home"),
        mix("either", "Either way, as long as it's one on one with Liz.", "fresh-start", "at-home"),
      ],
    },
    {
      id: "invest",
      prompt: "How ready are you to invest in yourself?",
      options: [
        one("ready", "Ready to put time and money into a plan that's mine.", "fresh-start"),
        one("busy", "I can invest if it fits a busy week.", "steady-keeper"),
        one("accountable", "I want accountability, not another generic list.", "at-home"),
        mix("consult-first", "I want the $150 consult, then I'll decide on more.", "fresh-start", "steady-keeper"),
      ],
    },
    {
      id: "worth",
      prompt: "What would make this worth it?",
      options: [
        one("holds", "A routine that holds on a full week.", "steady-keeper"),
        one("with", "A personal next step, and someone to stay with it.", "fresh-start"),
        one("home", "Feeling at home in my body, day to day.", "at-home"),
        mix("next", "A clear next step from one talk with Liz.", "at-home", "fresh-start"),
      ],
    },
  ],
} as const satisfies DirectQuiz;

export const weightMenQuiz = {
  id: "weight-loss-men",
  angle: "weight-loss",
  audience: "men",
  path: "/quiz/weight-loss/men",
  resultPath: "/quiz/weight-loss/men/result",
  eyebrow: "Weight",
  typeLead: "your plan type is",
  defaultHook: "keep",
  hooks: {
    keep: { id: "keep", title: "Find a plan you can actually keep", note },
  },
  experiment: {
    id: "weight-loss-men-direct-quiz",
    active: false,
    split: "50/50",
    controlPath: "/weight-loss/men",
    challengerPath: "/quiz/weight-loss/men",
    hookParam: "hook",
    variantParam: "variant",
  },
  outcomes: [
    {
      id: "schedule-first",
      name: "The Schedule-First",
      badge: "sun",
      insights: [
        "Work fills the day, so a plan has to fit what's left.",
        "You want clear steps, not a generic list.",
        "Accountability with Liz has to live inside the week you already have.",
      ],
    },
    {
      id: "no-restart",
      name: "The No-Restart",
      badge: "moon",
      insights: [
        "Plans fall off when the week gets loud.",
        "You want accountability so this one stays up.",
        "A first conversation should leave you with a next step you can use.",
      ],
    },
    {
      id: "straight-plan",
      name: "The Straight Plan",
      badge: "sprout",
      insights: [
        "You want a personal plan, practical and yours.",
        "You want to feel at home in your body without a harsh push.",
        "Liz builds it with you, one on one, then you know the next step.",
      ],
    },
  ],
  questions: [
    {
      id: "week",
      prompt: "What does a normal week look like?",
      options: [
        one("work", "Work fills the day, and the routine gets whatever is left.", "schedule-first"),
        one("knocked", "I start a plan, then the week knocks it out.", "no-restart"),
        one("running", "I'm building a routine I can run without fuss.", "straight-plan"),
        mix("shifts", "It changes week to week, and I need a plan that can too.", "schedule-first", "straight-plan"),
      ],
    },
    {
      id: "want",
      prompt: "What do you want from this?",
      options: [
        one("fit", "A plan that fits the schedule I already have.", "schedule-first"),
        one("stay", "Accountability so I don't keep starting over.", "no-restart"),
        one("home", "To feel at home in my body, with a routine I trust.", "straight-plan"),
        mix("simple", "A simple plan and a clear next step.", "no-restart", "straight-plan"),
      ],
    },
    {
      id: "plan",
      prompt: "How should the plan be built?",
      options: [
        one("calendar", "Around my calendar, not a generic list.", "schedule-first"),
        one("checkins", "With check-ins so it doesn't fall off.", "no-restart"),
        one("liz", "One on one with Liz, practical and personal.", "straight-plan"),
        mix("adjust", "A first pass I can adjust once we talk.", "schedule-first", "straight-plan"),
      ],
    },
    {
      id: "time",
      prompt: "How much time can this take?",
      options: [
        one("blocks", "Small blocks between what's already booked.", "schedule-first"),
        one("enough", "Enough to keep it going, not a second job.", "no-restart"),
        one("room", "I'll make room if the plan is worth keeping.", "straight-plan"),
        mix("small", "Start small, then keep only what works.", "schedule-first", "no-restart"),
      ],
    },
    {
      id: "talk",
      prompt: "How should the first conversation go?",
      options: [
        one("video-day", "By video, from wherever the day already is.", "schedule-first"),
        one("straight", "By video, straight talk about the week.", "no-restart"),
        one("virtual-first", "Virtual first. In-clinic care in Boca Raton only if it fits.", "straight-plan"),
        mix("either", "Either way, as long as it's one on one with Liz.", "schedule-first", "straight-plan"),
      ],
    },
    {
      id: "invest",
      prompt: "How ready are you to invest in this?",
      options: [
        one("ready", "Ready to put time and money into a plan that's mine.", "straight-plan"),
        one("workweek", "I can invest if it fits a full work week.", "schedule-first"),
        one("accountable", "I want accountability, not another restart.", "no-restart"),
        mix("consult-first", "I want the $150 consult, then I'll decide on more.", "straight-plan", "no-restart"),
      ],
    },
    {
      id: "worth",
      prompt: "What would make this worth it?",
      options: [
        one("survives", "A routine that survives a busy week.", "schedule-first"),
        one("stays", "Staying with it, instead of starting over.", "no-restart"),
        one("home", "Feeling at home in my body, day to day.", "straight-plan"),
        mix("next", "A clear next step from one talk with Liz.", "schedule-first", "straight-plan"),
      ],
    },
  ],
} as const satisfies DirectQuiz;

export const directQuizzes = [energyWomenQuiz, energyMenQuiz, weightWomenQuiz, weightMenQuiz] as const;

export type DirectQuizId = (typeof directQuizzes)[number]["id"];

const quizIds = new Set<string>(directQuizzes.map((quiz) => quiz.id));
const outcomeIds = new Set<string>(directQuizzes.flatMap((quiz) => quiz.outcomes.map((outcome) => outcome.id)));

export function isDirectQuizId(value: string): value is DirectQuizId {
  return quizIds.has(value);
}

export function isDirectOutcomeId(value: string): boolean {
  return outcomeIds.has(value);
}

export function directQuizById(id: string) {
  return directQuizzes.find((quiz) => quiz.id === id) ?? null;
}
