import type { CSSProperties } from "react";
import { themeVars } from "@/config/theme";

/**
 * Preview palettes. The live site uses `current`.
 * To make another palette the default, change `DEFAULT_THEME_ID`.
 *
 * White on Medicinal Sage #7F9486 is 3.24:1, so sage CTAs use #5C7064 (5.31:1).
 */

export const themeIds = [
  "current",
  "stone",
  "sage-tonal",
  "blue-sage",
  "linen",
  "coastal",
] as const;
export type ThemeId = (typeof themeIds)[number];

export const DEFAULT_THEME_ID: ThemeId = "current";

export const themeLabels: Record<ThemeId, string> = {
  current: "Current",
  stone: "Stone",
  "sage-tonal": "Sage Tonal",
  "blue-sage": "Blue & Sage",
  linen: "Linen",
  coastal: "Coastal Blue",
};

const current = themeVars;

const stone = {
  ...current,
  "--surface": "#FFFFFF",
  "--surface-alt": "#F2F5F7",
  "--paper": "#FFFFFF",
  "--cream": "#FFFFFF",
  "--ink": "#0F1113",
  "--muted": "#2E3236",
  "--sage": "#3F5D73",
  "--sage-brand": "#7F9486",
  "--sage-deep": "#2E3236",
  "--sage-mid": "#3F5D73",
  "--button": "#3F5D73",
  "--button-hover": "#2F4554",
  "--line": "#A7ADB3",
  "--rule": "#A7ADB3",
  "--clay": "#3F5D73",
  "--clay-deep": "#2E3236",
  "--clay-soft": "#F2F5F7",
  "--clay-light": "#F2F5F7",
} as CSSProperties;

const sageTonal = {
  ...current,
  "--surface": "#FAFBF9",
  "--surface-alt": "#EEF2EE",
  "--paper": "#FFFFFF",
  "--cream": "#FFFFFF",
  "--ink": "#0F1113",
  "--muted": "#2E3236",
  "--sage": "#5C7064",
  "--sage-brand": "#5C7064",
  "--sage-deep": "#4E6156",
  "--sage-mid": "#5C7064",
  "--button": "#5C7064",
  "--button-hover": "#4E6156",
  "--line": "#D5DED7",
  "--rule": "#D5DED7",
  "--clay": "#5C7064",
  "--clay-deep": "#0F1113",
  "--clay-soft": "#EEF2EE",
  "--clay-light": "#EEF2EE",
} as CSSProperties;

const blueSage = {
  ...current,
  "--surface": "#FFFFFF",
  "--surface-alt": "#F1F4F1",
  "--paper": "#FFFFFF",
  "--cream": "#FFFFFF",
  "--ink": "#0F1113",
  "--muted": "#2E3236",
  "--sage": "#5C7064",
  "--sage-brand": "#5C7064",
  "--sage-deep": "#3F5D73",
  "--sage-mid": "#5C7064",
  "--button": "#3F5D73",
  "--button-hover": "#2F4554",
  "--line": "#D5DED7",
  "--rule": "#5C7064",
  "--clay": "#5C7064",
  "--clay-deep": "#0F1113",
  "--clay-soft": "#F1F4F1",
  "--clay-light": "#F1F4F1",
} as CSSProperties;

const linen = {
  ...current,
  "--surface": "#FAF8F5",
  "--surface-alt": "#F3EFE9",
  "--paper": "#FFFFFF",
  "--cream": "#FAF8F5",
  "--ink": "#2E3236",
  "--muted": "#2E3236",
  "--sage": "#3F5D73",
  "--sage-brand": "#3F5D73",
  "--sage-deep": "#2E3236",
  "--sage-mid": "#3F5D73",
  "--button": "#3F5D73",
  "--button-hover": "#2F4554",
  "--line": "#E3DDD4",
  "--rule": "#E3DDD4",
  "--clay": "#3F5D73",
  "--clay-deep": "#2E3236",
  "--clay-soft": "#F3EFE9",
  "--clay-light": "#FAF8F5",
} as CSSProperties;

const coastal = {
  ...current,
  "--surface": "#FFFFFF",
  "--surface-alt": "#EEF2F5",
  "--paper": "#FFFFFF",
  "--cream": "#FFFFFF",
  "--ink": "#0F1113",
  "--muted": "#2E3236",
  "--sage": "#3F5D73",
  "--sage-brand": "#3F5D73",
  "--sage-deep": "#2F4554",
  "--sage-mid": "#3F5D73",
  "--button": "#3F5D73",
  "--button-hover": "#2F4554",
  "--line": "#D6DFE6",
  "--rule": "#D6DFE6",
  "--clay": "#3F5D73",
  "--clay-deep": "#0F1113",
  "--clay-soft": "#EEF2F5",
  "--clay-light": "#EEF2F5",
} as CSSProperties;

export const themePalettes: Record<ThemeId, CSSProperties> = {
  current,
  stone,
  "sage-tonal": sageTonal,
  "blue-sage": blueSage,
  linen,
  coastal,
};

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return themeIds.includes(value as ThemeId);
}

/** White text on the resting CTA fill. */
export const themeButtonContrast: Record<ThemeId, { fill: string; text: string; ratio: string }> = {
  current: { fill: "#3F5D73", text: "#FFFFFF", ratio: "6.94:1" },
  stone: { fill: "#3F5D73", text: "#FFFFFF", ratio: "6.94:1" },
  "sage-tonal": { fill: "#5C7064", text: "#FFFFFF", ratio: "5.31:1" },
  "blue-sage": { fill: "#3F5D73", text: "#FFFFFF", ratio: "6.94:1" },
  linen: { fill: "#3F5D73", text: "#FFFFFF", ratio: "6.94:1" },
  coastal: { fill: "#3F5D73", text: "#FFFFFF", ratio: "6.94:1" },
};
