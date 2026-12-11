import { cookies, headers } from "next/headers";
import { FireEvent } from "@/components/fire-event";
import { hasConsent } from "@/lib/consent";

export default async function ScheduleEventPage() {
  const store = await cookies();
  const headerList = await headers();
  const header = store.getAll().map((cookie) => `${cookie.name}=${cookie.value}`).join("; ");
  return (
    <main className="mx-auto max-w-xl px-5 py-20">
      <h1 className="font-serif text-3xl">You&apos;re all set</h1>
      <p className="mt-3 text-muted">You can close this page and return to your consult check.</p>
      {hasConsent(header, headerList.get("sec-gpc")) ? <FireEvent name="Schedule" /> : null}
    </main>
  );
}
