# GoHighLevel Reference

This document is the source of truth for all GHL values used by this project.

- Sample website reference: `projectgateway.ph/`
- Audience: dental leads who should convert into booked consults
- Channels: SMS, email, social, forms
- Canonical first template slug: `new-patient-offer`

## Environment Contract (Server-Only)

These values should be stored in local `.env.local` and Vercel project environment variables.

| Name | Description | Status |
| --- | --- | --- |
| `GHL_BASE_URL` | GHL API base URL (for example `https://services.leadconnectorhq.com`) | TODO |
| `GHL_LOCATION_ID` | Location ID for this clinic account | TODO |
| `GHL_PRIVATE_INTEGRATION_TOKEN` | Private integration token for server-side API calls | TODO |
| `GHL_WEBHOOK_SECRET` | Shared secret expected on incoming webhook requests | TODO |
| `GHL_FORM_EMBED_BASE_URL` | GHL form embed host (for example `https://api.leadconnectorhq.com/widget/form`) | TODO |

## Template Mapping

| Key | Purpose | Value |
| --- | --- | --- |
| `GHL_FORM_ID_NEW_PATIENT_OFFER` | Primary form for `new-patient-offer` | TODO |
| `GHL_WORKFLOW_ID_NEW_PATIENT_OFFER` | Workflow to trigger after lead capture | TODO |
| `GHL_CALENDAR_ID_NEW_PATIENT_OFFER` | Booking calendar for consult scheduling | TODO |
| `GHL_TAGS_NEW_PATIENT_OFFER` | Comma-separated tags for campaign attribution | TODO |

## Webhook Endpoints

| Event | Endpoint | Secret Header | Status |
| --- | --- | --- | --- |
| Contact/lead event | `/api/ghl/webhooks` | `x-ghl-webhook-secret` | TODO |
| Conversion analytics mirror (optional) | `/api/analytics/events` | n/a | TODO |

## Custom Values

| Name | Key | Value |
| --- | --- | --- |
| doctor_email | `{{custom_values.doctor_email}}` | - |
| doctor_first_name | `{{custom_values.doctor_first_name}}` | - |
| doctor_name | `{{custom_values.doctor_name}}` | - |
| doctor_phone | `{{custom_values.doctor_phone}}` | - |
| doctor_specialty | `{{custom_values.doctor_specialty}}` | - |
| financing_options | `{{custom_values.financing_options}}` | - |
| followup_from_email | `{{custom_values.followup_from_email}}` | - |
| followup_from_name | `{{custom_values.followup_from_name}}` | - |
| imaging_type | `{{custom_values.imaging_type}}` | - |
| implant_price_high | `{{custom_values.implant_price_high}}` | - |
| implant_price_low | `{{custom_values.implant_price_low}}` | - |
| practice_address | `{{custom_values.practice_address}}` | - |
| practice_city | `{{custom_values.practice_city}}` | - |
| practice_name | `{{custom_values.practice_name}}` | - |
| practice_phone | `{{custom_values.practice_phone}}` | - |
| practice_state | `{{custom_values.practice_state}}` | - |
| practice_tagline | `{{custom_values.practice_tagline}}` | - |
| practice_website | `{{custom_values.practice_website}}` | - |
| procedures_offered | `{{custom_values.procedures_offered}}` | - |
| setter_email | `{{custom_values.setter_email}}` | - |
| setter_name | `{{custom_values.setter_name}}` | - |