import type { Metadata } from "next";
import { DirectQuizResult } from "@/components/energy-direct-result";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";
import { weightWomenQuiz } from "@/lib/direct-quizzes";

export const metadata: Metadata = {
  title: "Your plan type",
  description: "Your result, then a $150 virtual consult with Liz Suarez.",
  robots: { index: false, follow: false },
};

export default function WeightWomenResultPage() {
  return (
    <>
      <EnergyQuizBar />
      <DirectQuizResult quiz={weightWomenQuiz} />
    </>
  );
}
