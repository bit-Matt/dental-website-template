# Dental Template Project Context

This document is the working context for building reusable dental clinic landing page and website templates with Next.js, Vercel deployment, and GoHighLevel (GHL) integration.

Use this as the orientation document at project start, then refine it as implementation details become concrete.

---

## 1) Project Goal

Build a template-driven frontend system for dental clinics that:

- ships fast and looks premium
- supports reusable section/page templates
- integrates with GHL for forms, contact capture, tags, workflows, and booking flows
- is easy to deploy and maintain on Vercel

Primary frontend stack:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Vercel hosting

---

## 2) Scope and Deliverables

### In scope

- Multi-template landing pages for dental offers (example: implants, whitening, emergency visits, new patient promos)
- Reusable component library and page blocks
- Form and conversion tracking wiring
- GHL integration layer (API/webhook/form embed strategy)
- Deployment pipeline to Vercel

### Out of scope (for now)

- Full clinic backend/EHR integration
- Billing systems outside GHL/Stripe flow
- Broad CRM migration work

---

## 3) Recommended Technical Architecture

### Frontend

- Next.js App Router for routing and layouts
- Tailwind + design tokens for brand/theme portability
- Server Components by default, Client Components where interactivity is needed
- Optional MD or CMS content sources later, but start with code-based templates for speed

### Deployment

- Vercel for preview and production
- Environment variables managed in Vercel (never commit `.env`)
- Branch previews for rapid review with stakeholders

### GHL integration strategy

Use a pragmatic hybrid model:

1. **Fastest path**: GHL form embeds and GHL workflows for most lead capture pages.
2. **API path**: Next.js server routes call GHL APIs for custom flows (when embeds are too limiting).
3. **Webhook path**: capture/forward events to automation tooling as needed.

Important:

- Keep secrets server-side only.
- Use location-scoped values and references from the dedicated GHL reference doc that will live in the project.
- Avoid hardcoding GHL IDs inside UI components.

---

## 4) Project Setup Checklist

1. Initialize Next.js app (TypeScript + Tailwind + App Router).
2. Create environment variable contract (`.env.example`) with placeholder names only.
3. Define template folder structure (`templates`, `components`, `lib`, `app` routes).
4. Add a lightweight GHL integration layer under `lib/ghl`.
5. Add analytics/event instrumentation points (form submit, booking intent, CTA clicks).
6. Configure Vercel project, environment vars, preview deployments.
7. Run end-to-end test flow from page submit to GHL contact/tag/workflow trigger.

---

## 5) Skills To Symlink Into The Project

Create project-local skill links in `.cursor/skills/` so the same behavior is available in this repo.

### Core skill set (recommended)

| Skill | Source path | Why it matters |
|---|---|---|
| `marketing-stack` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/marketing-stack` | GHL-centered integration patterns (forms, webhook plumbing, Stripe/GHL handoff). |
| `analytics-setup` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/analytics-setup` | Conversion tracking strategy around GHL + page analytics. |
| `conversion-ux` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/conversion-ux` | High-converting page layout and CTA flow. |
| `design-system` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/design-system` | Reusable visual tokens/components for premium clinic templates. |
| `mobile-responsive` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/mobile-responsive` | Mobile-first polish and responsive constraints. |
| `brand-color-application` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/brand-color-application` | Makes clinic-specific branding feel intentional, not generic. |
| `funnel-select` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/funnel-select` | Picks page/funnel pattern based on offer and goal before build. |
| `optin-funnel` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/optin-funnel` | Lead magnet and simple lead capture templates. |
| `application-funnel` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/application-funnel` | Qualification + booking flows that map well to consult pages. |
| `deploy-vercel` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/deploy-vercel` | Deployment patterns and environment handling for Vercel. |
| `conversion-audit` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/conversion-audit` | Structured CRO pass before release. |
| `page-speed` | `c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/page-speed` | Performance checks for ad and local-search traffic pages. |
| `impeccable` | `c:/Users/matth/.agents/skills/impeccable` | High-quality frontend critique and polishing workflow. |

---

## 6) Symlink Commands (Windows / PowerShell)

Run from the dental-template repository root.

```powershell
New-Item -ItemType Directory -Force -Path ".cursor/skills" | Out-Null

New-Item -ItemType SymbolicLink -Path ".cursor/skills/marketing-stack" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/marketing-stack"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/analytics-setup" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/analytics-setup"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/conversion-ux" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/conversion-ux"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/design-system" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/design-system"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/mobile-responsive" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/mobile-responsive"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/brand-color-application" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/brand-color-application"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/funnel-select" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/funnel-select"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/optin-funnel" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/optin-funnel"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/application-funnel" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/application-funnel"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/deploy-vercel" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/deploy-vercel"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/conversion-audit" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/conversion-audit"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/page-speed" -Target "c:/Users/matth/Documents/WORK-STUFF/work-projects/agents/skills/page-speed"
New-Item -ItemType SymbolicLink -Path ".cursor/skills/impeccable" -Target "c:/Users/matth/.agents/skills/impeccable"
```

If symbolic links require elevation on your machine, run PowerShell as Administrator or enable Developer Mode in Windows.

---

## 7) Suggested Repository Skeleton (Next.js)

```text
app/
  (marketing)/
    [templateSlug]/
      page.tsx
  api/
    ghl/
      contacts/route.ts
      webhooks/route.ts
components/
  sections/
  ui/
lib/
  ghl/
    client.ts
    contacts.ts
    forms.ts
    workflows.ts
  analytics/
  config/
templates/
  dental/
    general-cleaning/
    dental-implants/
    invisalign/
```

---

## 8) GHL Reference Document Contract

A separate project document will contain GHL search values and references. This should be treated as the source of truth.

Expected fields (example names):

- `GHL_BASE_URL`
- `GHL_LOCATION_ID`
- `GHL_PRIVATE_INTEGRATION_TOKEN`
- `GHL_FORM_IDS` (per template)
- `GHL_WORKFLOW_IDS`
- `GHL_CALENDAR_IDS`
- `GHL_CUSTOM_FIELD_MAP`
- webhook endpoint references

Implementation rule:

- UI/template code reads from typed config interfaces and env values, never from hardcoded IDs.

---

## 9) Working Conventions

- Keep templates modular and composable.
- Prefer reusable sections over one-off pages.
- Validate every conversion path on mobile and desktop.
- Keep integration logic isolated in `lib/ghl`.
- Add concise docs whenever a new template type or integration pattern is introduced.

---

## 10) Immediate Next Steps

1. Create the new dental-template repository.
2. Copy this file into that repo root.
3. Add the separate GHL reference document.
4. Run symlink setup for skills.
5. Scaffold Next.js project and initial template routes.
6. Implement first end-to-end template (for example: New Patient Offer page) with GHL submit flow.

