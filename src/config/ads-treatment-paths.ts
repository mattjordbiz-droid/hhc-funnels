import type { TreatmentPage } from "./treatment-pages";

export type AdsTreatmentPage = Omit<TreatmentPage, "path"> & {
  path: "/personalized-weight-loss" | "/hormones" | "/hormones-women" | "/hormones-men";
  contactAudience?: "neutral" | "women" | "men";
};

export const adsTreatmentTags: Record<string, string> = {
  "/personalized-weight-loss": "page-weight-loss-ads",
  "/hormones": "page-hormones-ads",
  "/hormones-women": "page-hormones-women-ads",
  "/hormones-men": "page-hormones-men-ads",
};
