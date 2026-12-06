"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SnapCarousel({
  label,
  children,
  className,
  gridClassName = "md:grid-cols-3 md:gap-4",
}: {
  label: string;
  children: ReactNode;
  className?: string;
  gridClassName?: string;
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const slides = [...el.children] as HTMLElement[];
    const first = slides[0];
    if (!first) return;
    const x = el.scrollLeft;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const dist = Math.abs(slide.offsetLeft - first.offsetLeft - x);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  function goTo(index: number) {
    const el = scroller.current;
    const slide = el?.children[index] as HTMLElement | undefined;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !slide || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: slide.offsetLeft - first.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <div className={className}>
      <ul
        ref={scroller}
        tabIndex={0}
        aria-label={label}
        className={cn(
          "-mx-5 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden",
          "md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 md:pb-0",
          gridClassName,
        )}
      >
        {items.map((child, index) => (
          <li key={index} className="w-[84%] shrink-0 snap-start md:w-auto md:min-w-0">
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${label}, item ${index + 1} of ${items.length}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => goTo(index)}
            className="flex h-6 items-center justify-center px-1"
          >
            <span
              className={cn(
                "h-1.5 rounded-full",
                active === index ? "w-4 bg-sage-mid" : "w-1.5 bg-line",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
