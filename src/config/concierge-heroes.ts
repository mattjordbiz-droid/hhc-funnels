import { followUpContactStart } from "@/config/follow-up";
import type { BrandPhoto } from "@/config/theme";

/**
 * Hero drafts for /concierge, for Liz to pick from (17 Dec 2026).
 * Preview with /concierge?hero=a, ?hero=b or ?hero=c. No param, or any other
 * value, shows the current hero (Draft A copy as committed in e5494cb).
 * PENDING LIZ'S APPROVAL. No price in any hero.
 */

export type ConciergeHeroId = "a" | "b" | "c";

export type ConciergeHero = {
  id: ConciergeHeroId;
  label: string;
  angle: string;
  eyebrow: string;
  title: string;
  sub: string;
  cta: string;
  note: string;
  facts: string[];
  photo: BrandPhoto;
};

const introNote = `Start with an introductory call. ${followUpContactStart()} will get to know you and see how she can help.`;

const laptopPhoto: BrandPhoto = {
  src: "/photos/liz-laptop.webp",
  alt: "Liz Suarez working on a laptop",
  width: 1024,
  height: 1280,
  objectPosition: "center 20%",
};

const wallPortrait: BrandPhoto = {
  src: "/photos/liz-portrait-wall.webp",
  alt: "Liz Suarez smiling at the camera",
  width: 1024,
  height: 1280,
  objectPosition: "center 30%",
};

const deskPortrait: BrandPhoto = {
  src: "/photos/liz-desk-portrait.webp",
  alt: "Liz Suarez seated at her desk, facing the camera",
  width: 1024,
  height: 1280,
  objectPosition: "center 25%",
};

export const conciergeHeroDrafts: Record<ConciergeHeroId, ConciergeHero> = {
  a: {
    id: "a",
    label: "Draft A",
    angle: "Direct access",
    eyebrow: "Holistic Health Concierge · Virtual care",
    title: "A personal practitioner, only a text away.",
    sub: "Members get Liz Suarez's direct phone number and can text her when they need her. Virtual concierge care, from wherever you are.",
    cta: "Request an introductory call",
    note: introNote,
    facts: ["Direct access for members", "Text Liz when you need her", "Consult by video", "One on one with Liz"],
    photo: laptopPhoto,
  },
  b: {
    id: "b",
    label: "Draft B",
    angle: "Being known",
    eyebrow: "One on one with Liz Suarez",
    title: "One practitioner who knows your whole story.",
    sub: "No starting over with someone new each time. Liz Suarez gets to know your history, your routine, and your goals, and stays with you by video, wherever you are.",
    cta: "Request an introductory call",
    note: introNote,
    facts: ["One on one with Liz", "A plan built around you", "Virtual care", "Ongoing support from Liz"],
    photo: wallPortrait,
  },
  c: {
    id: "c",
    label: "Draft C",
    angle: "Virtual and personal, from anywhere",
    eyebrow: "Virtual concierge care with Liz Suarez",
    title: "Concierge care with Liz, wherever you are.",
    sub: "Meet Liz one on one by video, from home, work, or wherever life takes you. As a member, you have her direct number when you need her.",
    cta: "Request an introductory call",
    note: introNote,
    facts: ["Virtual care", "From wherever you are", "One on one with Liz", "Direct access for members"],
    photo: deskPortrait,
  },
};

export function resolveConciergeHero(value: string | string[] | undefined): ConciergeHero | null {
  const v = Array.isArray(value) ? value[0] : value;
  if (v === "a" || v === "b" || v === "c") return conciergeHeroDrafts[v];
  return null;
}
