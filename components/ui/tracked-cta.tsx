"use client";

import Link from "next/link";

import { sendAnalyticsEvent, type AnalyticsEventName } from "@/lib/analytics/events";

interface TrackedCtaProps {
  ctaId?: string;
  label: string;
  href: string;
  templateSlug: string;
  eventName: AnalyticsEventName;
  eventSource: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function TrackedCta({
  ctaId,
  label,
  href,
  templateSlug,
  eventName,
  eventSource,
  variant = "primary",
  className = "",
}: TrackedCtaProps) {
  const baseClassName =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
      : "inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 transition hover:bg-zinc-100";

  return (
    <Link
      id={ctaId}
      className={`${baseClassName} ${className}`.trim()}
      href={href}
      onClick={() => {
        void sendAnalyticsEvent({
          eventName,
          templateSlug,
          source: eventSource,
          metadata: { href, label },
        });
      }}
    >
      {label}
    </Link>
  );
}
