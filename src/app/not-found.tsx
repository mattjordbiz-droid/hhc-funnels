import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 sm:px-8">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">404</p>
        <h1 className="mt-3 font-serif text-4xl tracking-[-0.02em] md:text-5xl">That page isn&apos;t on the site.</h1>
        <p className="mt-4 text-lg text-muted">The two places to start are energy and weight.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/energy" className="font-medium text-sage underline-offset-4 hover:underline">
            Energy
          </Link>
          <Link href="/weight-loss" className="font-medium text-sage underline-offset-4 hover:underline">
            Weight
          </Link>
          <Link href="/" className="font-medium text-sage underline-offset-4 hover:underline">
            Home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
