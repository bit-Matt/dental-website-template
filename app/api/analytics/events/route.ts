import { NextResponse } from "next/server";

import { TEMPLATE_SLUGS } from "@/lib/config";
import type { AnalyticsEventName } from "@/lib/analytics/events";

interface AnalyticsEventRequest {
  eventName?: AnalyticsEventName;
  templateSlug?: string;
  source?: string;
  metadata?: Record<string, string>;
}

const allowedEventNames = new Set<AnalyticsEventName>([
  "booking_intent",
  "cta_click",
  "form_start",
  "form_submit",
]);

export async function POST(request: Request) {
  const payload = (await request.json()) as AnalyticsEventRequest;

  if (
    !payload.eventName ||
    !allowedEventNames.has(payload.eventName) ||
    !payload.templateSlug ||
    !TEMPLATE_SLUGS.includes(payload.templateSlug as (typeof TEMPLATE_SLUGS)[number]) ||
    !payload.source
  ) {
    return NextResponse.json({ ok: false, error: "Invalid analytics payload." }, { status: 400 });
  }

  console.info("[analytics-event]", payload);
  return NextResponse.json({ ok: true }, { status: 202 });
}
