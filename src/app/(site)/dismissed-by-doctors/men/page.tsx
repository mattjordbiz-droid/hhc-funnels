import { LandingPage } from "@/components/landing-page";
import { dismissedVariants } from "@/config/campaigns";
import { energyPage } from "@/config/energy";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = dismissedVariants.men;

export const metadata = landingMetadata(variant);

export default function DismissedMenPage() {
  return <LandingPage page={energyPage} variant={variant} />;
}
