import type { Metadata } from "next";
import { ResultView } from "@/components/result-view";
import { energyQuiz } from "@/config/energy";

export const metadata: Metadata = {
  title: "Your consult check",
  description: "Your consult check, kept on this device.",
  robots: { index: false, follow: false },
};

export default function EnergyResultPage() {
  return <ResultView quiz={energyQuiz} />;
}
