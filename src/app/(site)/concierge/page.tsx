import type { Metadata } from "next";
import { ConciergeLanding } from "@/components/concierge-landing";
import { concierge } from "@/config/concierge-page";

// Draft premium concierge page. Not indexed until Matthew and Liz approve it.
export const metadata: Metadata = {
  title: concierge.metaTitle,
  description: concierge.metaDescription,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ConciergeLanding />;
}
