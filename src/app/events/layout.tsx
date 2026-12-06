import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Event",
  robots: { index: false, follow: false },
  referrer: "origin",
};

export default function EventsLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-full bg-cream">{children}</div>;
}
