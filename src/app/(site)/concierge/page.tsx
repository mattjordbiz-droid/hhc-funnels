import type { Metadata } from "next";
import { ConciergeLanding } from "@/components/concierge-landing";
import { concierge } from "@/config/concierge-page";

// Draft premium concierge page. Not indexed until Matthew and Liz approve it.
export const metadata: Metadata = {
  title: concierge.metaTitle,
  description: concierge.metaDescription,
  robots: { index: false, follow: false },
};

type PageProps = { searchParams: Promise<{ hero?: string | string[] }> };

// ?hero=a|b|c previews a hero draft for review. Any other value shows the current hero.
export default async function Page({ searchParams }: PageProps) {
  const { hero } = await searchParams;
  return <ConciergeLanding hero={hero} />;
}
