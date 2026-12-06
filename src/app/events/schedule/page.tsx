import { FireEvent } from "@/components/fire-event";

export default function ScheduleEventPage() {
  return (
    <main className="mx-auto max-w-xl px-5 py-20">
      <h1 className="font-serif text-3xl">You&apos;re all set</h1>
      <p className="mt-3 text-muted">You can close this page and return to your consult check.</p>
      <FireEvent name="Schedule" />
    </main>
  );
}
