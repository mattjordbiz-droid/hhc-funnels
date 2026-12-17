import type { Metadata } from "next";
import { DirectQuizFlow, EnergyQuizBar } from "@/components/energy-direct-quiz";
import { weightMenQuiz } from "@/lib/direct-quizzes";

export const metadata: Metadata = {
  title: "Find a plan you can actually keep",
  description: "A short check, then a $150 virtual consult with Liz Suarez. Your $150 goes toward any treatment or bloodwork if you move ahead.",
  robots: { index: false, follow: false },
};

export default function WeightMenQuizPage() {
  return (
    <>
      <EnergyQuizBar />
      <DirectQuizFlow quiz={weightMenQuiz} />
    </>
  );
}
