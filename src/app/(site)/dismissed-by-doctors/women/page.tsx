import { LandingPage } from "@/components/landing-page";
import { dismissedVariants } from "@/config/campaigns";
import { energyPage } from "@/config/energy";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = dismissedVariants.women;

export const metadata = landingMetadata(variant);

export default function DismissedWomenPage() {
  return <LandingPage page={energyPage} variant={variant} />;
}
