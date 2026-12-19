import type { Metadata } from "next";
import { IdealWeightWomen } from "@/components/ideal-weight-women";

export const metadata: Metadata = {
  title: "You've done the diets",
  description:
    "A physician-overseen virtual consult with Liz for adults 18 and older. Virtual care, one on one with Liz Suarez.",
  robots: { index: false, follow: false },
};

export default function IdealWeightWomenPreview() {
  return <IdealWeightWomen />;
}
