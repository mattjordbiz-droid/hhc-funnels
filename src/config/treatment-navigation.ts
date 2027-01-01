import { adsTreatmentTags } from "./ads-treatment-paths";

/**
 * Lightweight route list for the shared client header and footer.
 * Keeps the full treatment page copy out of the browser bundle.
 */
export const conciergeNavigationPath = "/concierge";

export const treatmentNavigationSlugs = [
  "iv-therapy",
  "bloodwork",
  "hormone-health",
  "medical-weight-loss",
  "lab-testing",
  "peptide-therapy",
  "lyme-disease",
] as const;

export function isTreatmentNavigationSlug(slug: string): boolean {
  return (treatmentNavigationSlugs as readonly string[]).includes(slug) ||
    Object.prototype.hasOwnProperty.call(adsTreatmentTags, "/" + slug);
}
