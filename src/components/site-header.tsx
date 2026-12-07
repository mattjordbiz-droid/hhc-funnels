import Link from "next/link";
import { HeaderQuizLink } from "@/components/header-quiz-link";
import { theme } from "@/config/theme";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-surface/90 backdrop-blur-md">
      <div className="h-1 bg-gradient-to-r from-sage-deep via-sage to-sage-mid" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[70rem] items-center justify-center px-5 py-3 sm:px-8">
        <Link href="/" className="absolute left-5 flex min-w-0 items-center rounded-control sm:left-8">
          {/* SVG wordmark from the theme config. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={theme.logo.src}
            alt={theme.logo.alt}
            className="h-14 w-auto sm:h-[4.5rem]"
          />
        </Link>
        <HeaderQuizLink />
      </div>
    </header>
  );
}
