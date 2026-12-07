"use client";

import { useEffect, useRef } from "react";
import { trackMetaViewContent } from "@/lib/meta-browser";

export function MetaViewContent({ contentName }: { contentName: string }) {
  const fired = useRef("");

  useEffect(() => {
    if (fired.current === contentName) return;
    fired.current = contentName;
    trackMetaViewContent(contentName);
  }, [contentName]);

  return null;
}
