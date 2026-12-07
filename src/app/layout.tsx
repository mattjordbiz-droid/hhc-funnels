import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Suspense, type ReactNode } from "react";
import { CookieConsent } from "@/components/cookie-consent";
import { MetaPixel } from "@/components/meta-pixel";
import { SiteTracking } from "@/components/site-tracking";
import { theme } from "@/config/theme";
import { DEFAULT_THEME_ID, isThemeId, themePalettes } from "@/config/themes";
import { noindexRobots, siteOrigin } from "@/lib/indexing";
import "./globals.css";

const siteUrl = siteOrigin();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: noindexRobots,
  title: {
    default: "Holistic Health Concierge",
    template: "%s · Holistic Health Concierge",
  },
  description:
    "Physician-overseen care for energy and weight. Virtual consults, with treatment in person in Boca Raton, Florida.",
  applicationName: "Holistic Health Concierge",
  openGraph: {
    siteName: "Holistic Health Concierge",
    type: "website",
    locale: "en_US",
  },
  other: {
    "facebook-domain-verification": "jmjghjx2xjl4g6zle5xg3ngenxdo4r",
  },
};

export const viewport: Viewport = {
  themeColor: theme.colors.paper,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

async function ThemeScope({ children }: { children: ReactNode }) {
  const headerList = await headers();
  const requested = headerList.get("x-preview-theme");
  const preview = headerList.get("x-preview-active") === "1" && isThemeId(requested);
  const themeId = preview ? requested : DEFAULT_THEME_ID;

  return (
    <div
      data-theme={themeId}
      style={themePalettes[themeId]}
      className={`theme-${themeId} flex min-h-full flex-1 flex-col bg-surface text-ink`}
    >
      {children}
      <SiteTracking />
      <CookieConsent />
    </div>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${theme.fontClassName} h-full`} style={themePalettes[DEFAULT_THEME_ID]} data-theme={DEFAULT_THEME_ID}>
      <body className="flex min-h-full flex-col bg-surface font-sans text-ink antialiased">
        <MetaPixel />
        <Suspense>
          <ThemeScope>{children}</ThemeScope>
        </Suspense>
      </body>
    </html>
  );
}
