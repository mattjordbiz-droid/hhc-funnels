import { attributionCookie, parseAttribution } from "@/lib/attribution";
import { deliverLead, parseSafeLead, rateLimit, sendMetaLead, stripHealthFields } from "@/lib/lead-pipe";
import { readQuizAnswers, saveQuizAnswers } from "@/lib/quiz-answers";
import { refererPathname } from "@/lib/meta-match";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

export async function POST(request: Request) {
  if (!rateLimit(clientIp(request))) {
    return Response.json(
      { ok: false, error: "Please wait a moment and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  // Read the quiz answers before they are stripped from the lead. They only go to saveQuizAnswers.
  const quizAnswers = readQuizAnswers(body);

  const cleaned = body && typeof body === "object" && !Array.isArray(body)
    ? stripHealthFields(body as Record<string, unknown>)
    : body;
  if (cleaned && typeof cleaned === "object" && !Array.isArray(cleaned)) {
    const cookie = parseAttribution(
      request.headers.get("cookie")?.match(new RegExp(`${attributionCookie}=([^;]+)`))?.[1]
        ? decodeURIComponent(
            request.headers.get("cookie")!.match(new RegExp(`${attributionCookie}=([^;]+)`))![1],
          )
        : null,
    );
    if (cookie) {
      const current = (cleaned as { attribution?: unknown }).attribution;
      const incoming =
        current && typeof current === "object" ? (current as Record<string, unknown>) : {};
      (cleaned as { attribution: Record<string, string> }).attribution = {
        utm_source: cookie.utm_source || String(incoming.utm_source ?? ""),
        utm_medium: cookie.utm_medium || String(incoming.utm_medium ?? ""),
        utm_campaign: cookie.utm_campaign || String(incoming.utm_campaign ?? ""),
        utm_content: cookie.utm_content || String(incoming.utm_content ?? ""),
        fbclid: cookie.fbclid || String(incoming.fbclid ?? ""),
        gclid: cookie.gclid || String(incoming.gclid ?? ""),
        ad_id: cookie.ad_id || String(incoming.ad_id ?? ""),
        landing_path: cookie.landing_path || String(incoming.landing_path ?? ""),
      };
    }
  }

  const parsed = parseSafeLead(cleaned);
  if (!parsed.ok) {
    return Response.json({ ok: false, error: parsed.error }, { status: parsed.status });
  }

  try {
    const result = await deliverLead(parsed.lead);
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error }, { status: result.status });
    }
    if (quizAnswers) {
      try {
        await saveQuizAnswers(quizAnswers, result.contactId ?? null);
      } catch {
        console.error("Quiz answers were not saved");
      }
    }
    const origin = new URL(request.url).origin;
    const record = cleaned as Record<string, unknown>;
    const pagePath = typeof record.pagePath === "string" ? record.pagePath : refererPathname(request.headers.get("referer"));
    const zip = typeof record.zip === "string" ? record.zip : null;
    await sendMetaLead(parsed.lead, {
      ip: clientIp(request),
      userAgent: request.headers.get("user-agent") ?? "",
      origin,
      cookie: request.headers.get("cookie"),
      gpc: request.headers.get("sec-gpc"),
      pagePath,
      zip,
    });
    return Response.json({ ok: true, delivered: result.delivered, mode: result.mode });
  } catch {
    console.error("Lead route failed");
    return Response.json(
      { ok: false, error: "We couldn't send that just now. Please try again." },
      { status: 500 },
    );
  }
}
