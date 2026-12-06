import { LandingPage } from "@/components/landing-page";
import { clothesVariants } from "@/config/campaigns";
import { landingMetadata } from "@/lib/landing-metadata";
import { weightLossPage } from "@/config/weight-loss";

const variant = clothesVariants.men;

export const metadata = landingMetadata(variant);

export default function ClothesMenPage() {
  return <LandingPage page={weightLossPage} variant={variant} />;
}
