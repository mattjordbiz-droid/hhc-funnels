import type { Metadata } from "next";
import { QuizFlow } from "@/components/quiz-flow";
import { weightLossQuiz } from "@/config/weight-loss";

export const metadata: Metadata = {
  title: "See if a consult makes sense for you",
  description: "A short check for adults 18 and older, before booking a virtual consult.",
  robots: { index: false, follow: false },
};

export default function WeightLossQuizPage() {
  return <QuizFlow quiz={weightLossQuiz} />;
}
