import type { Metadata } from "next";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";
import { VideoArm } from "@/components/video-arm";

export const metadata: Metadata = {
  title: "A longer look with Liz Suarez",
  robots: { index: false, follow: false },
};

export default function VideoEnergyMenPage() {
  return (
    <>
      <EnergyQuizBar />
      <VideoArm angle="energy" audience="men" headline="A straight look at a full week" />
    </>
  );
}
