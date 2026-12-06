import type { Metadata } from "next";
import { IdealWeightWomen } from "@/components/ideal-weight-women";

export const metadata: Metadata = {
  title: "You've done the diets",
  description:
    "A physician-overseen virtual consult with Liz for adults 18 and older. In-clinic care is in Boca Raton.",
  robots: { index: false, follow: false },
};

export default function IdealWeightWomenPreview() {
  return <IdealWeightWomen />;
}
