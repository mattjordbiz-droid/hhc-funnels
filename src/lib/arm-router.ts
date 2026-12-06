export const testArmsList = ["quiz", "pay", "video"] as const;
export type TestArm = (typeof testArmsList)[number];

export type GoFunnelKey = "energy/women" | "energy/men" | "weight-loss/women" | "weight-loss/men";

export const goFunnels: Record<
  GoFunnelKey,
  { control: string; quiz: string; pay: string; video: string }
> = {
  "energy/women": {
    control: "/energy/women",
    quiz: "/quiz/energy/women",
    pay: "/energy/women",
    video: "/video/energy/women",
  },
  "energy/men": {
    control: "/energy/men",
    quiz: "/quiz/energy/men",
    pay: "/energy/men",
    video: "/video/energy/men",
  },
  "weight-loss/women": {
    control: "/weight-loss/women",
    quiz: "/quiz/weight-loss/women",
    pay: "/weight-loss/women",
    video: "/video/weight-loss/women",
  },
  "weight-loss/men": {
    control: "/weight-loss/men",
    quiz: "/quiz/weight-loss/men",
    pay: "/weight-loss/men",
    video: "/video/weight-loss/men",
  },
};

const trackedParams = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ad_id"] as const;

export function armCookieName(angle: string, audience: string) {
  return `yhhc_arm_${angle}_${audience}`;
}

export function parseTestArm(value: string | null | undefined): TestArm | null {
  if (value === "quiz" || value === "pay" || value === "video") return value;
  return null;
}

/** One third each. 0 inclusive, 1 exclusive. */
export function pickArm(randomValue: number): TestArm {
  if (randomValue < 1 / 3) return "quiz";
  if (randomValue < 2 / 3) return "pay";
  return "video";
}

export function resolveGoRequest(input: {
  active: boolean;
  key: GoFunnelKey;
  cookie: string | null;
  randomValue: number;
  searchParams: URLSearchParams;
}) {
  const funnel = goFunnels[input.key];
  const search = new URLSearchParams();
  for (const name of trackedParams) {
    const value = input.searchParams.get(name);
    if (value) search.set(name, value);
  }

  if (!input.active) {
    return { pathname: funnel.control, search: search.toString(), arm: null as TestArm | null, setCookie: null as string | null };
  }

  const sticky = parseTestArm(input.cookie);
  const arm = sticky ?? pickArm(input.randomValue);
  search.set("variant", arm);
  return {
    pathname: funnel[arm],
    search: search.toString(),
    arm,
    setCookie: sticky ? null : arm,
  };
}

export function armTag(arm: TestArm) {
  return `arm_${arm}`;
}

export function readStoredArm(angle: string, audience: string): TestArm | null {
  if (typeof document === "undefined") return null;
  const fromQuery = parseTestArm(new URLSearchParams(window.location.search).get("variant"));
  if (fromQuery) return fromQuery;
  const name = armCookieName(angle, audience);
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]+)`));
  return parseTestArm(match ? decodeURIComponent(match[1]) : null);
}
