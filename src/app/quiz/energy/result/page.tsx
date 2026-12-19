import type { Metadata } from "next";
import { DirectQuizResult } from "@/components/energy-direct-result";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";
import { energyWomenQuiz } from "@/lib/direct-quizzes";

export const metadata: Metadata = {
  title: "Your energy reset type",
  description: "Your result, then a $150 virtual consult with Liz Suarez. Your $150 goes toward any treatment or bloodwork if you move ahead.",
  robots: { index: false, follow: false },
};

export default function EnergyDirectResultPage() {
  return (
    <>
      <EnergyQuizBar />
      <DirectQuizResult quiz={energyWomenQuiz} />
    </>
  );
}
