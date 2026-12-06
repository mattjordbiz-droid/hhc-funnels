"use client";

import { useEffect } from "react";
import { fireNeutralEvent } from "@/lib/track-client";

export function FireEvent({ name }: { name: "Lead" | "Schedule" }) {
  useEffect(() => {
    void fireNeutralEvent(name);
  }, [name]);

  return null;
}
