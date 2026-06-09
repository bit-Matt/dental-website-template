import type { TemplateSlug } from "@/lib/config";
import { newPatientOfferTemplate } from "@/templates/dental/new-patient-offer";
import { beyondsmileDentalTemplate } from "@/templates/dental/beyondsmile-dental";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

const templateRegistry: Record<TemplateSlug, DentalTemplateDefinition> = {
  "new-patient-offer": newPatientOfferTemplate,
  "beyondsmile-dental": beyondsmileDentalTemplate,
};

export function getDentalTemplateBySlug(slug: TemplateSlug): DentalTemplateDefinition {
  return templateRegistry[slug];
}

export const dentalTemplateSlugs = Object.keys(templateRegistry) as TemplateSlug[];
