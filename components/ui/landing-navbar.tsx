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
    <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#" className="inline-flex items-center text-base font-bold uppercase tracking-wider text-sky-800 transition hover:opacity-95">
          <svg className="mr-2.5 h-6 w-6 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C10.2 2 9 3.5 9 5c0 1.5 1.2 2 3 2.5 1.8-.5 3-1 3-2.5 0-1.5-1.2-3-3-3Z" />
            <path d="M7.5 6C5.5 6 4 7.5 4 9.5c0 2.5 1 4.5 2 6.5 1.2 2.3 2 4.5 2 6 0 1.1.9 2 2 2 .8 0 1.5-.5 1.8-1.2l.2-.8.2.8c.3.7 1 1.2 1.8 1.2 1.1 0 2-.9 2-2 0-1.5.8-3.7 2-6 1-2 2-4 2-6.5C20 7.5 18.5 6 16.5 6h-9Z" />
          </svg>
          {practiceName}
        </a>

        <nav className="hidden h-12 items-center gap-1.5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-zinc-600 transition-all duration-200 hover:bg-sky-50 hover:text-sky-700"
              onClick={() => trackNavClick(item.eventSource, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            className="cta-primary ml-2 h-10 min-h-10 px-5 text-sm font-semibold shadow-sm"
            onClick={() => trackNavClick("nav-primary-booking", "#booking")}
          >
            {bookingCtaLabel}
          </a>
        </nav>

        <button
          type="button"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:bg-zinc-100 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label="Toggle navigation menu"
        >
          <div className="flex h-5 w-5 flex-col justify-between">
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 origin-center ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 origin-center ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav-panel" className="border-t border-zinc-100 bg-white/95 px-6 py-4 shadow-lg backdrop-blur-md md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium text-zinc-700 transition hover:bg-sky-50 hover:text-sky-700"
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
