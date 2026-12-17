"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { site } from "@/config/site";

export function StickyCta({
  href,
  label = site.landingCta,
  onClick,
}: {
  href: string;
  label?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("hero-cta");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pt-3 backdrop-blur-md md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {href.startsWith("http") ? (
        <a
          href={href}
          data-testid="sticky-cta"
          onClick={onClick}
          className="flex min-h-12 w-full items-center justify-center rounded-button bg-button px-4 text-center text-[0.95rem] font-medium text-white hover:bg-button-hover"
        >
          {label}
        </a>
      ) : (
        <Link
          href={href}
          data-testid="sticky-cta"
          onClick={onClick}
          className="flex min-h-12 w-full items-center justify-center rounded-button bg-button px-4 text-center text-[0.95rem] font-medium text-white hover:bg-button-hover"
        >
          {label}
        </Link>
      )}
    </div>
  );
}
