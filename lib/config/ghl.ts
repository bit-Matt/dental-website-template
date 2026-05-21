import { readOptionalEnv, readRequiredEnv } from "@/lib/config/env";

export const TEMPLATE_SLUGS = ["new-patient-offer"] as const;
export type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];

type TemplateMap = Record<TemplateSlug, string>;

export interface GhlServerConfig {
  baseUrl: string;
  locationId: string;
  privateToken: string;
  webhookSecret?: string;
  formEmbedBaseUrl: string;
  forms: TemplateMap;
  workflows: TemplateMap;
  calendars: TemplateMap;
  tags: Record<TemplateSlug, string[]>;
}

export interface GhlPublicConfig {
  formIds: TemplateMap;
  siteUrl: string;
}

const defaultPublicSiteUrl = "http://localhost:3000";

export function getGhlServerConfig(): GhlServerConfig {
  return {
    baseUrl: readRequiredEnv("GHL_BASE_URL"),
    locationId: readRequiredEnv("GHL_LOCATION_ID"),
    privateToken: readRequiredEnv("GHL_PRIVATE_INTEGRATION_TOKEN"),
    webhookSecret: readOptionalEnv("GHL_WEBHOOK_SECRET"),
    formEmbedBaseUrl: readOptionalEnv("GHL_FORM_EMBED_BASE_URL") ?? "https://api.leadconnectorhq.com/widget/form",
    forms: {
      "new-patient-offer": readRequiredEnv("GHL_FORM_ID_NEW_PATIENT_OFFER"),
    },
    workflows: {
      "new-patient-offer": readRequiredEnv("GHL_WORKFLOW_ID_NEW_PATIENT_OFFER"),
    },
    calendars: {
      "new-patient-offer": readRequiredEnv("GHL_CALENDAR_ID_NEW_PATIENT_OFFER"),
    },
    tags: {
      "new-patient-offer": splitCsvToValues(
        readOptionalEnv("GHL_TAGS_NEW_PATIENT_OFFER") ?? "new-patient-offer"
      ),
    },
  };
}

export function getGhlPublicConfig(): GhlPublicConfig {
  return {
    formIds: {
      "new-patient-offer":
        readOptionalEnv("NEXT_PUBLIC_GHL_FORM_ID_NEW_PATIENT_OFFER") ??
        "replace-with-public-form-id",
    },
    siteUrl: readOptionalEnv("NEXT_PUBLIC_SITE_URL") ?? defaultPublicSiteUrl,
  };
}

export function splitCsvToValues(input: string): string[] {
  return input
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}
