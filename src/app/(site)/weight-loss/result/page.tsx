import type { Metadata } from "next";
import { ResultView } from "@/components/result-view";
import { weightLossQuiz } from "@/config/weight-loss";

export const metadata: Metadata = {
  title: "Your consult check",
  description: "Your consult check, kept on this device.",
  robots: { index: false, follow: false },
};

export default function WeightLossResultPage() {
  return <ResultView quiz={weightLossQuiz} />;
}
