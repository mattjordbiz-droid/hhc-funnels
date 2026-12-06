import { LandingPage } from "@/components/landing-page";
import { energyPage, energyVariants } from "@/config/energy";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = energyVariants.neutral;

export const metadata = landingMetadata(variant);

export default function EnergyPage() {
  return <LandingPage page={energyPage} variant={variant} />;
}
