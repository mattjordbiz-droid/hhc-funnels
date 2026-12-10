"use client";

import { useEffect, useRef } from "react";
import { consentChangeEvent, hasConsent } from "@/lib/consent";
import { trackMetaViewContent } from "@/lib/meta-browser";

export function MetaViewContent({ contentName }: { contentName: string }) {
  const fired = useRef("");

  useEffect(() => {
    const fire = () => {
      if (!hasConsent()) return;
      if (fired.current === contentName) return;
      fired.current = contentName;
      trackMetaViewContent(contentName);
    };
    fire();
    window.addEventListener(consentChangeEvent, fire);
    return () => window.removeEventListener(consentChangeEvent, fire);
  }, [contentName]);

  return null;
}
