import type { Metadata } from "next";
import { QuizFlow } from "@/components/quiz-flow";
import { energyQuiz } from "@/config/energy";

export const metadata: Metadata = {
  title: "See if a consult makes sense for you",
  description: "A short check before booking a virtual consult.",
  robots: { index: false, follow: false },
};

export default function EnergyQuizPage() {
  return <QuizFlow quiz={energyQuiz} />;
}
