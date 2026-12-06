import type { Metadata } from "next";
import { ConsultConfirmed } from "@/components/consult-confirmed";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";

export const metadata: Metadata = {
  title: "Pick a time with Liz",
  description: "Choose a time for your $150 virtual consult.",
  robots: { index: false, follow: false },
};

export default function BookConfirmedPage() {
  return (
    <>
      <EnergyQuizBar />
      <ConsultConfirmed />
    </>
  );
}
