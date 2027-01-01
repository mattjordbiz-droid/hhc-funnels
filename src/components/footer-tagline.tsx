"use client";

import { usePathname } from "next/navigation";
import { conciergeNavigationPath as conciergePath, isTreatmentNavigationSlug } from "@/config/treatment-navigation";
import { site } from "@/config/site";

/**
 * Footer line under the logo. /concierge and the Google treatment pages
 * (including /peptide-therapy) frame care as virtual or in-person with physician-overseen
 * care (Liz, 29 Dec 2026). Every other page keeps the
 * existing virtual care line.
 */
export function FooterTagline() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const slug = pathname.replace(/^\//, "");
  const physicianLed = pathname === conciergePath || isTreatmentNavigationSlug(slug);
  return (
    <p className="mt-3 text-sm text-cream/80">
      {physicianLed
        ? `Virtual or in-person care · Physician-overseen care · Based in ${site.city}`
        : `Virtual care with Liz Suarez · Based in ${site.city}`}
    </p>
  );
}
