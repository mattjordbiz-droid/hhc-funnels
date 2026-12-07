import type { Metadata } from "next";
import type { LandingVariant } from "@/lib/content";
import { absoluteUrl, indexRobots } from "@/lib/indexing";

export function landingMetadata(variant: LandingVariant): Metadata {
  const url = absoluteUrl(variant.path);
  return {
    title: variant.meta.title,
    description: variant.meta.description,
    robots: indexRobots,
    alternates: { canonical: url },
    openGraph: {
      title: variant.meta.title,
      description: variant.meta.description,
      url,
    },
  };
}
