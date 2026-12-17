import type { Metadata } from "next";
import { DirectQuizFlow, EnergyQuizBar } from "@/components/energy-direct-quiz";
import { weightWomenQuiz } from "@/lib/direct-quizzes";

export const metadata: Metadata = {
  title: "Find a plan that fits your real week",
  description: "A short check, then a $150 virtual consult with Liz Suarez. Your $150 goes toward any treatment or bloodwork if you move ahead.",
  robots: { index: false, follow: false },
};

export default function WeightWomenQuizPage() {
  return (
    <>
      <EnergyQuizBar />
      <DirectQuizFlow quiz={weightWomenQuiz} />
    </>
  );
}
