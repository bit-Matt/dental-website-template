"use client";

import { useState } from "react";

import { sendAnalyticsEvent } from "@/lib/analytics/events";
import type { TemplateSlug } from "@/lib/config";

interface NavItem {
  label: string;
  href: string;
  eventSource: string;
}

const navItems: NavItem[] = [
  { label: "Services", href: "#services", eventSource: "nav-services" },
  { label: "Products", href: "#products", eventSource: "nav-products" },
  { label: "Reviews", href: "#reviews", eventSource: "nav-reviews" },
  { label: "FAQs", href: "#faqs", eventSource: "nav-faqs" },
  { label: "Booking", href: "#booking", eventSource: "nav-booking" },
];

interface LandingNavbarProps {
  templateSlug: TemplateSlug;
  practiceName: string;
  bookingCtaLabel: string;
}

export function LandingNavbar({ templateSlug, practiceName, bookingCtaLabel }: LandingNavbarProps) {
  const [open, setOpen] = useState(false);

  const trackNavClick = (source: string, href: string) => {
    const eventName = href === "#booking" ? "booking_intent" : "cta_click";
    void sendAnalyticsEvent({
      eventName,
      templateSlug,
      source,
      metadata: { href },
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#" className="inline-flex h-12 items-center text-sm font-semibold uppercase tracking-wide text-sky-700">
          {practiceName}
        </a>

        <nav className="hidden h-12 items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-12 items-center rounded-md px-3 text-sm font-medium text-zinc-700 transition hover:bg-sky-50 hover:text-sky-700"
              onClick={() => trackNavClick(item.eventSource, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            className="inline-flex h-12 items-center justify-center rounded-full bg-sky-600 px-5 text-sm font-semibold text-white transition hover:bg-sky-700"
            onClick={() => trackNavClick("nav-primary-booking", "#booking")}
          >
            {bookingCtaLabel}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-zinc-300 px-3 text-sm font-semibold text-zinc-700 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
        >
          Menu
        </button>
      </div>

      {open ? (
        <div id="mobile-nav-panel" className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-md px-3 font-medium text-zinc-700 hover:bg-zinc-100"
                onClick={() => {
                  trackNavClick(item.eventSource, item.href);
                  setOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
