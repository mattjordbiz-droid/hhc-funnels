import { attributionFromCookieHeader } from "@/lib/attribution";
import { hasConsent } from "@/lib/consent";
import { rateLimit } from "@/lib/lead-pipe";
import { readScheduleBeacon, sendMetaCapi } from "@/lib/meta-capi";
import { refererPathname } from "@/lib/meta-match";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(ip)) return new Response(null, { status: 204 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }

  const event = readScheduleBeacon(body);
  if (!event) return new Response(null, { status: 400 });

  const cookie = request.headers.get("cookie");
  const gpc = request.headers.get("sec-gpc");
  if (!hasConsent(cookie, gpc)) return new Response(null, { status: 204 });
  const attribution = attributionFromCookieHeader(cookie);
  await sendMetaCapi({
    eventName: "Schedule",
    eventId: event.eventId,
    contentName: event.contentName,
    pagePath: event.pagePath || refererPathname(request.headers.get("referer")),
    email: event.email,
    phone: event.phone,
    firstName: event.firstName,
    zip: event.zip,
    origin: new URL(request.url).origin,
    ip,
    userAgent: request.headers.get("user-agent") ?? "",
    cookieHeader: cookie,
    gpc,
    fbclid: attribution?.fbclid,
  });
  return new Response(null, { status: 204 });
}
