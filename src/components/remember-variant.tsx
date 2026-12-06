"use client";

import { useEffect } from "react";
import type { AngleId, VariantId } from "@/lib/content";
import { saveAngle, saveVariant } from "@/lib/storage";

export function RememberVariant({
  funnel,
  variant,
  angle,
}: {
  funnel: string;
  variant: VariantId;
  angle: AngleId;
}) {
  useEffect(() => {
    saveVariant(funnel, variant);
    saveAngle(funnel, angle);
  }, [funnel, variant, angle]);

  return null;
}
