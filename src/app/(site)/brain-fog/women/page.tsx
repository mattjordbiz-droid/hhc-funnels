import { LandingPage } from "@/components/landing-page";
import { brainFogVariants } from "@/config/campaigns";
import { energyPage } from "@/config/energy";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = brainFogVariants.women;

export const metadata = landingMetadata(variant);

export default function BrainFogWomenPage() {
  return <LandingPage page={energyPage} variant={variant} />;
}
