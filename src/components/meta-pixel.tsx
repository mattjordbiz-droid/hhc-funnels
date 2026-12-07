import Script from "next/script";
import { Suspense } from "react";
import { MetaRouteTracker } from "@/components/meta-route-tracker";

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
const safePixelId = /^\d{5,20}$/.test(pixelId) ? pixelId : "";

/**
 * Site-wide Meta pixel. PageView on the first load is inside the snippet.
 * Later route changes are tracked by MetaRouteTracker.
 * autoConfig and pushState are off so Meta does not scrape page text.
 */
export function MetaPixel() {
  if (!safePixelId) return null;
  const bootstrap = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq.disablePushState=true;fbq('set','autoConfig',false,'${safePixelId}');fbq('init','${safePixelId}');fbq('track','PageView');`;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {bootstrap}
      </Script>
      <Suspense fallback={null}>
        <MetaRouteTracker />
      </Suspense>
    </>
  );
}
