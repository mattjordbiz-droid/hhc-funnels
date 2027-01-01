import type { Metadata } from "next";
import { TreatmentLanding } from "@/components/treatment-landing";
import { adsTreatmentPages } from "@/config/ads-treatment-pages";

const page = adsTreatmentPages.hormonesWomen;

// Ads-only landing page. Not indexed and not listed in the sitemap.
export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TreatmentLanding page={page} />;
}
