"use client";

import { usePathname } from "next/navigation";
import { conciergeNavigationPath } from "@/config/treatment-navigation";
import { site } from "@/config/site";

/**
 * Footer line under the logo. /concierge and the Google treatment pages
 * frame care as virtual or in-person with physician-overseen care.
 * CSS selects the treatment line when the page contains article[data-treatment],
 * which avoids sending a list of treatment routes to every browser.
 */
export function FooterTagline() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const treatmentLine = "Virtual or in-person care · Physician-overseen care · Based in " + site.city;
  if (pathname === conciergeNavigationPath) {
    return <p className="mt-3 text-sm text-cream/80">{treatmentLine}</p>;
  }
  return (
    <>
      <p className="footer-treatment-tagline mt-3 text-sm text-cream/80">{treatmentLine}</p>
      <p className="footer-default-tagline mt-3 text-sm text-cream/80">
        {`Virtual care with Liz Suarez · Based in ${site.city}`}
      </p>
    </>
  );
}
