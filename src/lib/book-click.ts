/** Lightweight hook for a later Meta Schedule or Lead wire. No pixel here. */
export function trackBookClick(funnel: string) {
  if (typeof window === "undefined") return;
  const payload = { event: "book_click", funnel };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
  window.dispatchEvent(new CustomEvent("book_click", { detail: { funnel } }));
}
