"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { rememberAttribution, startMarketing, trackPageView } from "@/lib/marketing";

export function SiteTracking() {
  const pathname = usePathname();

  useEffect(() => {
    rememberAttribution();
  }, [pathname]);

  useEffect(() => {
    void startMarketing().then(() => trackPageView());
    const onConsent = () => {
      rememberAttribution();
      void startMarketing().then(() => trackPageView());
    };
    window.addEventListener("yhhc-consent", onConsent);
    return () => window.removeEventListener("yhhc-consent", onConsent);
  }, [pathname]);

  return null;
}
