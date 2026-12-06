import { LandingPage } from "@/components/landing-page";
import { weightLossPage, weightLossVariants } from "@/config/weight-loss";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = weightLossVariants.men;

export const metadata = landingMetadata(variant);

export default function WeightLossMenPage() {
  return <LandingPage page={weightLossPage} variant={variant} />;
}
