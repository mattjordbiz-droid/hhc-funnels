import Image from "next/image";
import Link from "next/link";
import { PrivacyChoices } from "@/components/privacy-choices";
import { site } from "@/config/site";
import { theme } from "@/config/theme";

export function SiteFooter() {
  return (
    <footer className="bg-sage-deep text-cream">
      <div className="mx-auto max-w-[70rem] px-5 pb-24 pt-8 sm:px-8 lg:pb-12 lg:pt-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <Image
              src={theme.logo.whiteSrc}
              alt={theme.logo.alt}
              width={theme.logo.whiteWidth}
              height={theme.logo.whiteHeight}
              className="h-12 w-auto"
            />
            <p className="mt-3 text-sm text-cream/80">
              Virtual care with Liz Suarez · Based in {site.city}
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Legal">
            <Link href="/privacy" className="underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="underline-offset-4 hover:underline">
              Terms
            </Link>
            <PrivacyChoices />
          </nav>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-snug text-cream/90 md:mt-8 md:leading-relaxed">{site.disclaimer}</p>
        <p className="mt-4 text-xs text-cream/75 md:mt-6">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
