# Conversion QA Matrix

Use this matrix before promoting a template from preview to production.

## Devices and Browsers

- Desktop: Chrome, Edge
- Mobile: iOS Safari, Android Chrome

## Test Cases

| Area | Scenario | Expected Result |
| --- | --- | --- |
| Routing | Open `/new-patient-offer` | Page renders with hero, highlights, details, and lead form section |
| CTA tracking | Click primary CTA in hero | `booking_intent` event posted to `/api/analytics/events` |
| CTA tracking | Click secondary CTA (call action) | `cta_click` event posted to `/api/analytics/events` |
| Form embed | GHL iframe loads | Embed renders without layout break on desktop/mobile |
| API fallback form | Submit valid custom form | `/api/ghl/contacts` returns `201` and success message |
| API fallback form | Submit invalid payload | `/api/ghl/contacts` returns `400` |
| Workflow trigger | Valid custom submission | Contact enrollment call succeeds in GHL |
| Webhook auth | Send webhook with wrong secret | `/api/ghl/webhooks` returns `401` |
| Webhook ingest | Send webhook with valid secret | `/api/ghl/webhooks` returns `200` |
| Responsive layout | Hero + form section on mobile | No clipped CTAs or overflowing form controls |

## End-to-End Validation in GHL

After submit path testing, verify inside GHL:

1. Contact record is created.
2. Expected tags for `new-patient-offer` are attached.
3. `GHL_WORKFLOW_ID_NEW_PATIENT_OFFER` workflow enrollment is visible.
4. Calendar mapping for new patient flow is still valid.
