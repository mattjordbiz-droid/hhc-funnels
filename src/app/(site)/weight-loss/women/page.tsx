import { LandingPage } from "@/components/landing-page";
import { weightLossPage, weightLossVariants } from "@/config/weight-loss";
import { landingMetadata } from "@/lib/landing-metadata";

const variant = weightLossVariants.women;

export const metadata = landingMetadata(variant);

export default function WeightLossWomenPage() {
  return <LandingPage page={weightLossPage} variant={variant} />;
}
