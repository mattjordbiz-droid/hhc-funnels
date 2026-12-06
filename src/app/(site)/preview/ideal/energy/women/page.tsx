import type { Metadata } from "next";
import { IdealFunnel } from "@/components/ideal-funnel";
import { idealEnergyWomen } from "@/components/ideal-weight-women";

export const metadata: Metadata = {
  title: "You shouldn't be crashing at 3pm every day",
  description:
    "A physician-overseen virtual consult with Liz. In-clinic care is in Boca Raton.",
  robots: { index: false, follow: false },
};

export default function IdealEnergyWomenPreview() {
  return <IdealFunnel page={idealEnergyWomen} />;
}
