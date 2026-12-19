"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { conciergePath } from "@/config/concierge-page";
import { treatmentPages, type TreatmentSlug } from "@/config/treatment-pages";

const sources: Record<string, { quiz: string; angle: string; audience: string }> = {
  "/energy": { quiz: "/energy/quiz", angle: "energy", audience: "neutral" },
  "/energy/women": { quiz: "/energy/quiz", angle: "energy", audience: "women" },
  "/energy/men": { quiz: "/energy/quiz", angle: "energy", audience: "men" },
  "/weight-loss": { quiz: "/weight-loss/quiz", angle: "weight-loss", audience: "neutral" },
  "/weight-loss/women": { quiz: "/weight-loss/quiz", angle: "weight-loss", audience: "women" },
  "/preview/ideal/weight-loss/women": {
    quiz: "/weight-loss/quiz",
    angle: "weight-loss",
    audience: "women",
  },
  "/preview/ideal/weight-loss/men": {
    quiz: "/weight-loss/quiz",
    angle: "weight-loss",
    audience: "men",
  },
  "/preview/ideal/energy/women": {
    quiz: "/energy/quiz",
    angle: "energy",
    audience: "women",
  },
  "/preview/ideal/energy/men": {
    quiz: "/energy/quiz",
    angle: "energy",
    audience: "men",
  },
  "/weight-loss/men": { quiz: "/weight-loss/quiz", angle: "weight-loss", audience: "men" },
  "/dismissed-by-doctors/women": {
    quiz: "/energy/quiz",
    angle: "dismissed",
    audience: "women",
  },
  "/dismissed-by-doctors/men": {
    quiz: "/energy/quiz",
    angle: "dismissed",
    audience: "men",
  },
  "/brain-fog/women": { quiz: "/energy/quiz", angle: "brain-fog", audience: "women" },
  "/brain-fog/men": { quiz: "/energy/quiz", angle: "brain-fog", audience: "men" },
  "/clothes-not-fitting/women": {
    quiz: "/weight-loss/quiz",
    angle: "clothes-not-fitting",
    audience: "women",
  },
  "/clothes-not-fitting/men": {
    quiz: "/weight-loss/quiz",
    angle: "clothes-not-fitting",
    audience: "men",
  },
};

export function HeaderQuizLink() {
  const pathname = usePathname();
  const slug = pathname.replace(/^\//, "").replace(/\/$/, "") as TreatmentSlug;
  const treatment = slug in treatmentPages;
  const onConcierge = pathname.replace(/\/$/, "") === conciergePath;
  const source = sources[pathname];
  if (!source && !onConcierge) return null;
  // /concierge and the treatment pages use a contact form on the page, not the quiz.
  if (onConcierge || treatment) {
    return (
      <a
        href="#request-call"
        className="hidden shrink-0 rounded-button bg-button px-4 py-2 text-sm font-medium text-white hover:bg-button-hover sm:inline-flex"
      >
        Request a call
      </a>
    );
  }
  const href = `${source.quiz}?angle=${source.angle}&audience=${source.audience}`;

  return (
    <Link
      href={href}
      className="hidden shrink-0 rounded-button bg-button px-4 py-2 text-sm font-medium text-white hover:bg-button-hover sm:inline-flex"
    >
      2-minute check
    </Link>
  );
}
