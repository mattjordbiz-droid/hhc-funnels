import type { Metadata } from "next";
import { EnergyQuizBar } from "@/components/energy-direct-quiz";
import { VideoArm } from "@/components/video-arm";

export const metadata: Metadata = {
  title: "A longer look with Liz Suarez",
  robots: { index: false, follow: false },
};

export default function VideoWeightWomenPage() {
  return (
    <>
      <EnergyQuizBar />
      <VideoArm angle="weight-loss" audience="women" headline="A plan that fits the week you already have" />
    </>
  );
}
