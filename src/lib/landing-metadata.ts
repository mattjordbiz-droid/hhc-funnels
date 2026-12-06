import type { Metadata } from "next";
import type { LandingVariant } from "@/lib/content";

export function landingMetadata(variant: LandingVariant): Metadata {
  return {
    title: variant.meta.title,
    description: variant.meta.description,
    alternates: { canonical: variant.path },
    openGraph: {
      title: variant.meta.title,
      description: variant.meta.description,
      url: variant.path,
    },
  };
}
