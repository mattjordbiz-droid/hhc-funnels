const ALLOWED = new Set([
  "appointmentbooked",
  "bookingconfirmed",
  "calendarbooking",
  "schedule",
]);

function normalize(value: unknown) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

/** True only for an allowlisted booking signal. The message body is never forwarded. */
export function isScheduleMessage(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const record = data as Record<string, unknown>;
  return [record.event, record.type, record.message, record.action].some((value) =>
    ALLOWED.has(normalize(value)),
  );
}
