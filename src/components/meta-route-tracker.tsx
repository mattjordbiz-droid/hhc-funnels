"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackMetaPageView } from "@/lib/meta-browser";

export function MetaRouteTracker() {
  const pathname = usePathname();
  const seen = useRef<string | null>(null);

  useEffect(() => {
    if (seen.current === pathname) return;
    const initial = seen.current === null;
    seen.current = pathname;
    if (initial) return;
    trackMetaPageView();
  }, [pathname]);

  return null;
}
