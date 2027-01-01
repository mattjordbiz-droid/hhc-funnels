import type { TreatmentPage } from "./treatment-pages";

export type AdsTreatmentPage = Omit<TreatmentPage, "path"> & {
  path: "/personalized-weight-loss" | "/hormones";
  contactAudience?: "neutral" | "women";
};

export const adsTreatmentTags: Record<string, string> = {
  "/personalized-weight-loss": "page-weight-loss-ads",
  "/hormones": "page-hormones-ads",
};
