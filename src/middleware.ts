import { NextResponse, type NextRequest } from "next/server";
import { armCookieName, resolveGoRequest, type GoFunnelKey } from "@/lib/arm-router";
import { testArms } from "@/lib/test-arms";

const themeIds = ["current", "stone", "sage-tonal", "blue-sage", "linen", "coastal"];

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const go = pathname.match(/^\/go\/(energy|weight-loss)\/(women|men)\/?$/);
  if (go) {
    const angle = go[1] as "energy" | "weight-loss";
    const audience = go[2] as "women" | "men";
    const key = `${angle}/${audience}` as GoFunnelKey;
    const decision = resolveGoRequest({
      active: testArms.routerActive,
      key,
      cookie: request.cookies.get(armCookieName(angle, audience))?.value ?? null,
      randomValue: Math.random(),
      searchParams,
    });
    const url = request.nextUrl.clone();
    url.pathname = decision.pathname;
    url.search = decision.search ? `?${decision.search}` : "";
    const response = NextResponse.redirect(url);
    if (decision.setCookie) {
      response.cookies.set(armCookieName(angle, audience), decision.setCookie, {
        path: "/",
        maxAge: 60 * 60 * 24 * 90,
        sameSite: "lax",
      });
    }
    return response;
  }
  const fromPath = pathname.match(/^\/preview\/energy\/women\/([^/]+)\/?$/)?.[1] ?? null;
  if (fromPath && !themeIds.includes(fromPath)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const fromQuery = searchParams.get("theme");
  const chosen = fromPath ?? fromQuery;
  const headers = new Headers(request.headers);

  if (chosen && themeIds.includes(chosen)) {
    headers.set("x-preview-theme", chosen);
    headers.set("x-preview-active", "1");
  }

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|photos/|brand/).*)"],
};
