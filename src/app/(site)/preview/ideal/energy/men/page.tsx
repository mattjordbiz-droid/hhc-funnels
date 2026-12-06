import type { Metadata } from "next";
import { IdealFunnel } from "@/components/ideal-funnel";
import { idealEnergyMen } from "@/components/ideal-weight-women";

export const metadata: Metadata = {
  title: "Running on fumes by mid-afternoon",
  description:
    "A physician-overseen virtual consult with Liz. In-clinic care is in Boca Raton.",
  robots: { index: false, follow: false },
};

export default function IdealEnergyMenPreview() {
  return <IdealFunnel page={idealEnergyMen} />;
}
