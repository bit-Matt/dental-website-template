export type AnalyticsEventName = "cta_click" | "form_start" | "form_submit" | "booking_intent";

export interface AnalyticsPayload {
  eventName: AnalyticsEventName;
  templateSlug: string;
  source: string;
  metadata?: Record<string, string>;
}

export async function sendAnalyticsEvent(payload: AnalyticsPayload): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  try {
    await fetch("/api/analytics/events", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // We intentionally ignore analytics transport errors.
  }
}
