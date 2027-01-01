import type { TreatmentPage } from "./treatment-pages";

export type AdsTreatmentPage = Omit<TreatmentPage, "path"> & {
  path: "/personalized-weight-loss";
};

export const adsTreatmentTags: Record<string, string> = {
  "/personalized-weight-loss": "page-weight-loss-ads",
};
