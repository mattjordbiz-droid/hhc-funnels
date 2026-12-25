import type { Metadata } from "next";
import { TreatmentLanding } from "@/components/treatment-landing";
import { treatmentPages } from "@/config/treatment-pages";

const page = treatmentPages["peptide-therapy"];

// Draft for Google Search ads. Not indexed until Matthew and Liz approve it.
export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TreatmentLanding page={page} />;
}
