"use client";

import { Suspense, useEffect } from "react";
import { MetaRouteTracker } from "@/components/meta-route-tracker";
import { consentChangeEvent } from "@/lib/consent";
import { loadMetaPixel } from "@/lib/meta-pixel-loader";

/**
 * Site-wide Meta pixel. The bootstrap lives in the loader and runs unless the visitor opted out.
 * The first PageView is fired there. Later route changes are tracked by MetaRouteTracker.
 */
export function MetaPixel() {
  useEffect(() => {
    const start = () => {
      void loadMetaPixel().catch(() => undefined);
    };
    start();
    window.addEventListener(consentChangeEvent, start);
    return () => window.removeEventListener(consentChangeEvent, start);
  }, []);

  return (
    <Suspense fallback={null}>
      <MetaRouteTracker />
    </Suspense>
  );
}
