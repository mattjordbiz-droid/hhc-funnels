"use client";

import { openConsentChoices } from "@/lib/consent";

export function CookieChoicesLink() {
  return (
    <button
      type="button"
      className="bg-transparent p-0 text-left text-inherit underline-offset-4 hover:underline"
      onClick={() => openConsentChoices()}
    >
      Cookie choices
    </button>
  );
}
