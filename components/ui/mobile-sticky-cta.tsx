"use client";

import { useEffect, useState } from "react";

import { sendAnalyticsEvent } from "@/lib/analytics/events";
import type { TemplateSlug } from "@/lib/config";

interface MobileStickyCtaProps {
  templateSlug: TemplateSlug;
  label: string;
}

export function MobileStickyCta({ templateSlug, label }: MobileStickyCtaProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const heroCta = document.getElementById("hero-booking-cta");
    if (!heroCta) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(heroCta);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`mobile-cta-bar transition-all duration-300 ${
        isVisible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-hidden={!isVisible}
    >
      <a
        href="#booking"
        className="cta-primary mobile-cta-primary"
        onClick={() => {
          void sendAnalyticsEvent({
            eventName: "booking_intent",
            templateSlug,
            source: "mobile-sticky-booking",
            metadata: { href: "#booking" },
          });
        }}
      >
        {label}
      </a>
    </div>
  );
}
