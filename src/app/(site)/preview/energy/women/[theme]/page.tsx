import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { energyPage, energyVariants } from "@/config/energy";

export const metadata: Metadata = {
  title: "Theme preview",
  robots: { index: false, follow: false },
};

export default function EnergyWomenThemePreview() {
  return <LandingPage page={energyPage} variant={energyVariants.women} />;
}
