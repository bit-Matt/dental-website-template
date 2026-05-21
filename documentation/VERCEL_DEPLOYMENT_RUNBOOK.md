# Vercel Deployment Runbook

This runbook covers preview + production deployment for the dental template system.

## Environments

- Preview: every feature branch
- Production: main branch only

## Required Environment Variables

Set these in both preview and production unless marked optional:

- `GHL_BASE_URL`
- `GHL_LOCATION_ID`
- `GHL_PRIVATE_INTEGRATION_TOKEN`
- `GHL_WEBHOOK_SECRET` (recommended)
- `GHL_FORM_EMBED_BASE_URL`
- `GHL_FORM_ID_NEW_PATIENT_OFFER`
- `GHL_WORKFLOW_ID_NEW_PATIENT_OFFER`
- `GHL_CALENDAR_ID_NEW_PATIENT_OFFER`
- `GHL_TAGS_NEW_PATIENT_OFFER`
- `NEXT_PUBLIC_GHL_FORM_ID_NEW_PATIENT_OFFER`
- `NEXT_PUBLIC_SITE_URL`

## Preview Workflow

1. Push feature branch.
2. Wait for Vercel preview deployment.
3. Run the checks in `documentation/CONVERSION_QA_MATRIX.md`.
4. Collect stakeholder signoff in preview URL.

## Production Release Checklist

- [ ] All required env variables present in Vercel.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] Conversion QA matrix executed on preview.
- [ ] GHL contact creation and workflow enrollment verified.
- [ ] Analytics event endpoint receiving CTA and form events.
- [ ] Rollback owner assigned and aware of release window.

## Post-Release Smoke Test

1. Open production `/new-patient-offer`.
2. Click both CTAs and confirm analytics receipt.
3. Submit a test lead and confirm GHL contact/workflow behavior.
4. Trigger signed webhook test to `/api/ghl/webhooks`.
