import { attributionFromCookieHeader } from "@/lib/attribution";
import { hasConsent } from "@/lib/consent";
import { rateLimit, sendMetaStandardEvent } from "@/lib/lead-pipe";
import { refererPathname } from "@/lib/meta-match";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

export async function POST(request: Request) {
  if (!rateLimit(clientIp(request))) {
    return Response.json({ ok: false }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  const record = body as Record<string, unknown>;
  const eventName = record.eventName === "Purchase" || record.eventName === "Schedule" ? record.eventName : null;
  const eventId = typeof record.eventId === "string" ? record.eventId.slice(0, 80) : "";
  if (!eventName || !eventId) return Response.json({ ok: false }, { status: 400 });
  const cookie = request.headers.get("cookie");
  const gpc = request.headers.get("sec-gpc");
  if (!hasConsent(cookie, gpc)) return Response.json({ ok: true });
  await sendMetaStandardEvent({
    eventName,
    eventId,
    request: {
      ip: clientIp(request),
      userAgent: request.headers.get("user-agent") ?? "",
      origin: new URL(request.url).origin,
      cookie,
      gpc,
      pagePath: refererPathname(request.headers.get("referer")),
      fbclid: attributionFromCookieHeader(cookie)?.fbclid,
    },
  });
  return Response.json({ ok: true });
}
