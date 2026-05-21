# Template Integration Guide

This guide defines how to add and maintain dental templates without hardcoding GHL internals in UI components.

## Routing and Template Registry

- Dynamic route: `app/(marketing)/[templateSlug]/page.tsx`
- Registry source: `templates/dental/index.ts`
- Current canonical slug: `new-patient-offer`

To add a new template:

1. Create `templates/dental/<slug>.ts` with a `DentalTemplateDefinition`.
2. Register the template in `templates/dental/index.ts`.
3. Add env placeholders in `.env.example` and `documentation/GHL_REFERENCE.md`.
4. Extend typed config mapping in `lib/config/ghl.ts`.

## GHL Integration Boundaries

- Server-side GHL code stays under `lib/ghl/*`.
- API routes are the integration entry points:
  - `app/api/ghl/contacts/route.ts`
  - `app/api/ghl/webhooks/route.ts`
- UI components must not read raw GHL IDs directly.

## Conversion Instrumentation

Track events through `app/api/analytics/events/route.ts`:

- `cta_click`
- `booking_intent`
- `form_start`
- `form_submit`

Always include:

- `templateSlug`
- `source`
- optional `metadata`

## New Template Minimum Acceptance

- Dynamic route resolves and renders on desktop/mobile.
- CTA and booking intent events are emitted.
- Lead capture path is verified (embed and/or API fallback).
- GHL mappings are documented in `documentation/GHL_REFERENCE.md`.
