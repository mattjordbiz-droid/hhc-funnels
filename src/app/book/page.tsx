import type { Metadata } from "next";
import { ConsultBook } from "@/components/consult-book";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";

export const metadata: Metadata = {
  title: "Book your virtual consult",
  description: "A $150 virtual consult with Liz Suarez.",
  robots: { index: false, follow: false },
};

export default function BookPage() {
  return (
    <>
      <EnergyQuizBar />
      <ConsultBook />
    </>
  );
}
