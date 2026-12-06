import type { CSSProperties } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

/**
 * Brand theme. Edit this file to change colors, type, radius, logos, or photos.
 *
 * Primary buttons are Smokey Blue #3F5D73 with white text (6.94:1, WCAG AA).
 * Hover is #2F4554 (10:1 with white). Medicinal sage stays the secondary accent
 * for eyebrows, icons, and the focus ring. The official sage #7F9486 is 3.24:1
 * with white, so small sage text uses the darker step #5C7064 (5.31:1).
 * Stone Gray is for borders only.
 */

const sans = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
});

export type BrandPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, so a crop can favor a person without a new file. */
  objectPosition: string;
};

export const theme = {
  fonts: {
    sans: "Montserrat",
    serif: "Cormorant Garamond",
  },
  fontClassName: `${sans.variable} ${serif.variable}`,
  colors: {
    carbon: "#0F1113",
    graphite: "#2E3236",
    stone: "#A7ADB3",
    sage: "#7F9486",
    sageButton: "#5C7064",
    smokey: "#3F5D73",
    smokeyDeep: "#2F4554",
    navy: "#141E2B",
    paper: "#FAFBFC",
    white: "#FFFFFF",
    mist: "#F2F5F7",
    line: "#D5DCE1",
    danger: "#8C3A34",
  },
  radius: {
    button: "9999px",
    card: "1.25rem",
    media: "1.5rem",
    control: "0.75rem",
  },
  logo: {
    src: "/brand/logo.svg",
    alt: "Holistic Health Concierge",
    whiteSrc: "/brand/logo-white.png",
    whiteWidth: 1688,
    whiteHeight: 787,
  },
  photos: {
    waitingRoom: {
      src: "/photos/liz-waiting-room.webp",
      alt: "Liz in the clinic in Boca Raton",
      width: 1024,
      height: 1536,
      objectPosition: "center 12%",
    },
    withWoman: {
      src: "/photos/liz-patient-woman.webp",
      alt: "Liz with a patient at the clinic",
      width: 1800,
      height: 1200,
      objectPosition: "center 40%",
    },
    withMan: {
      src: "/photos/liz-patient-man.webp",
      alt: "Liz reviewing a plan with a patient",
      width: 1162,
      height: 1600,
      objectPosition: "center 34%",
    },
    withPatient: {
      src: "/photos/liz-with-patient.webp",
      alt: "Liz with a patient",
      width: 1165,
      height: 1052,
      objectPosition: "center 36%",
    },
    clinic: {
      src: "/photos/clinic-waiting-room.webp",
      alt: "The Holistic Health Concierge waiting room in Boca Raton",
      width: 1600,
      height: 1067,
      objectPosition: "center 58%",
    },
    stepTablet: {
      src: "/photos/step-tablet.webp",
      alt: "Liz looking at a tablet in the clinic",
      width: 900,
      height: 660,
      objectPosition: "62% 42%",
    },
    stepConsult: {
      src: "/photos/step-laptop.webp",
      alt: "Liz typing on a laptop at her desk",
      width: 900,
      height: 675,
      objectPosition: "35% 40%",
    },
    stepChairs: {
      src: "/photos/step-chairs.webp",
      alt: "Liz with two women seated in chairs at the clinic",
      width: 900,
      height: 600,
      objectPosition: "center 40%",
    },
    stepChairMan: {
      src: "/photos/step-chair-man.webp",
      alt: "Liz with a patient seated at the clinic",
      width: 900,
      height: 772,
      objectPosition: "center 30%",
    },
  },
} as const satisfies {
  fonts: { sans: string; serif: string };
  fontClassName: string;
  colors: Record<string, string>;
  radius: Record<string, string>;
  logo: {
    src: string;
    alt: string;
    whiteSrc: string;
    whiteWidth: number;
    whiteHeight: number;
  };
  photos: Record<string, BrandPhoto>;
};

export type PhotoId = keyof typeof theme.photos;

export const themeVars = {
  "--cream": theme.colors.paper,
  "--sand": theme.colors.mist,
  "--surface": theme.colors.paper,
  "--surface-alt": theme.colors.mist,
  "--paper": theme.colors.white,
  "--ink": theme.colors.carbon,
  "--muted": theme.colors.graphite,
  "--sage": theme.colors.sageButton,
  "--sage-brand": theme.colors.sage,
  "--sage-deep": theme.colors.navy,
  "--sage-mid": theme.colors.smokey,
  "--mist": "#E7EEE9",
  "--clay": theme.colors.smokey,
  "--clay-deep": theme.colors.graphite,
  "--clay-soft": "#E4EBE6",
  "--clay-light": "#E6EEF3",
  "--button": theme.colors.smokey,
  "--button-hover": theme.colors.smokeyDeep,
  "--line": theme.colors.line,
  "--rule": theme.colors.line,
  "--danger": theme.colors.danger,
  "--theme-radius-button": theme.radius.button,
  "--theme-radius-card": theme.radius.card,
  "--theme-radius-media": theme.radius.media,
  "--theme-radius-control": theme.radius.control,
} as CSSProperties;
