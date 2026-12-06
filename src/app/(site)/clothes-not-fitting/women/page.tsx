import { LandingPage } from "@/components/landing-page";
import { clothesVariants } from "@/config/campaigns";
import { landingMetadata } from "@/lib/landing-metadata";
import { weightLossPage } from "@/config/weight-loss";

const variant = clothesVariants.women;

export const metadata = landingMetadata(variant);

export default function ClothesWomenPage() {
  return <LandingPage page={weightLossPage} variant={variant} />;
}
