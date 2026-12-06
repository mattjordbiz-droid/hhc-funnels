import type { Metadata } from "next";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";
import { VideoArm } from "@/components/video-arm";

export const metadata: Metadata = {
  title: "A longer look with Liz Suarez",
  robots: { index: false, follow: false },
};

export default function VideoEnergyWomenPage() {
  return (
    <>
      <EnergyQuizBar />
      <VideoArm angle="energy" audience="women" headline="A longer look at a reset for your week" />
    </>
  );
}
