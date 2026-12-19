import type { Metadata } from "next";
import { IdealFunnel } from "@/components/ideal-funnel";
import { idealWeightMen } from "@/components/ideal-weight-women";

export const metadata: Metadata = {
  title: "You've done the diets. The scale still won't move",
  description:
    "A physician-overseen virtual consult with Liz for adults 18 and older. Virtual care, one on one with Liz Suarez.",
  robots: { index: false, follow: false },
};

export default function IdealWeightMenPreview() {
  return <IdealFunnel page={idealWeightMen} />;
}
