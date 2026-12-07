import { IdealFunnel, type IdealPage } from "@/components/ideal-funnel";
import { theme } from "@/config/theme";

const sharedNotFor = [
  "You want a quick reset or a one-week plan",
  "You're looking for a one-size-fits-all program",
  "You'd rather not have your history and labs reviewed",
] as const;

const weightNavy =
  'A standard checkup looks at a few numbers and stops at "in range." Liz looks at how the whole system is working: hormone balance, blood sugar and insulin, inflammation, and nutrient and gut health. It\'s usually more than one thing, which is why one more diet is rarely enough.';

const energyNavy =
  'A standard checkup looks at a few numbers and stops at "in range." Liz looks at how the whole system is working: hormone balance, blood sugar and insulin, inflammation, and nutrient and gut health. It\'s usually more than one thing, which is why one more supplement is rarely enough.';

const weightQuotes = [
  "I've tried everything and nothing works.",
  "I can't lose weight even when I eat clean and exercise.",
  "I just want to feel like myself again.",
] as const;

const energyQuotes = [
  "I'm exhausted no matter how much I sleep.",
  "My doctor says my labs are normal but I still feel terrible.",
  "I just want to feel like myself again.",
] as const;

const ready = "You're ready to stick to a plan custom built for you and your body";
const labs = "Your labs came back normal but you don't feel normal";

export const idealWeightWomen: IdealPage = {
  quizHref: "/weight-loss/quiz?angle=weight-loss&audience=women",
  eyebrow: "For adults 18+. Virtual consult, in-clinic care in Boca Raton.",
  title: "You've done the diets. Keto, calorie counting, the apps, the classes.",
  sub: "It worked for a while. Then it stopped. That's usually not a willpower problem. It's something nobody has looked at yet.",
  familiar: [
    "You eat well, you move, and nothing changes.",
    "The cravings hit by 3pm no matter what you do.",
    "Every new plan works for a few weeks, then stops.",
    "Your doctor said your labs were normal.",
  ],
  navyBody: weightNavy,
  dayOne: weightQuotes,
  forYou: [
    "You've tried the diets and the apps, and nothing lasted",
    labs,
    ready,
  ],
  notFor: sharedNotFor,
  finalTitle: "You've tried the diets. Now find out what's actually going on.",
  stepThreePhoto: theme.photos.stepChairs,
  heroSlug: "weightloss-women-hero",
  audience: "women",
};

export const idealEnergyWomen: IdealPage = {
  quizHref: "/energy/quiz?angle=energy&audience=women",
  eyebrow: "Virtual consult, in-clinic care in Boca Raton.",
  title: "You shouldn't be crashing at 3pm every day.",
  sub: "You sleep, you try the coffee and the supplements, and you're still running on empty. That's usually not a you problem. It's something nobody has looked at yet.",
  familiar: [
    "You sleep a full night and still wake up tired.",
    "Coffee gets you through drop-off, meetings and dinner.",
    "By 3pm, you're done.",
    "Your doctor said your labs were normal.",
  ],
  navyBody: energyNavy,
  dayOne: energyQuotes,
  forYou: [
    "You've tried more sleep, more coffee and supplements, and nothing lasted",
    labs,
    ready,
  ],
  notFor: sharedNotFor,
  finalTitle: "You've tried more sleep and more coffee. Now find out what's actually going on.",
  stepThreePhoto: theme.photos.stepChairs,
  heroSlug: "energy-women-hero",
  audience: "women",
};

export const idealEnergyMen: IdealPage = {
  quizHref: "/energy/quiz?angle=energy&audience=men",
  eyebrow: "Virtual consult, in-clinic care in Boca Raton.",
  title: "Running on fumes by mid-afternoon?",
  sub: "You sleep, you push through, and the energy still isn't there. That's usually not a willpower problem. It's something nobody has looked at yet.",
  familiar: [
    "You sleep, and you still wake up running on empty.",
    "Coffee is doing the job sleep used to do.",
    "By mid-afternoon, focus is gone.",
    "Your doctor said your labs were normal.",
  ],
  navyBody: energyNavy,
  dayOne: energyQuotes,
  forYou: [
    "You've tried more sleep, more coffee and pushing through, and nothing lasted",
    labs,
    ready,
  ],
  notFor: sharedNotFor,
  finalTitle: "You've tried more sleep and more coffee. Now find out what's actually going on.",
  stepThreePhoto: theme.photos.withMan,
  heroSlug: "energy-men-hero",
  audience: "men",
};

export const idealWeightMen: IdealPage = {
  quizHref: "/weight-loss/quiz?angle=weight-loss&audience=men",
  eyebrow: "For adults 18+. Virtual consult, in-clinic care in Boca Raton.",
  title: "You've done the diets. The scale still won't move.",
  sub: "You're putting in the effort. It still doesn't show. That's usually not a willpower problem. It's something nobody has looked at yet.",
  familiar: [
    "You train hard and eat clean. The scale doesn't move.",
    "The cravings win on the long days.",
    "Every strict plan works for a few weeks, then stops.",
    "Your doctor said your labs were normal.",
  ],
  navyBody: weightNavy,
  dayOne: weightQuotes,
  forYou: [
    "You've tried the diets and training harder, and nothing lasted",
    labs,
    ready,
  ],
  notFor: sharedNotFor,
  finalTitle: "You've put in the work. Now find out what's actually going on.",
  stepThreePhoto: theme.photos.withMan,
  heroSlug: "weightloss-men-hero",
  audience: "men",
};

export function IdealWeightWomen() {
  return <IdealFunnel page={idealWeightWomen} />;
}
