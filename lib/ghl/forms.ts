import type { TemplateSlug } from "@/lib/config";
import { getGhlServerConfig } from "@/lib/config";

export function getGhlFormEmbedUrl(templateSlug: TemplateSlug): string {
  const config = getGhlServerConfig();
  const formId = config.forms[templateSlug];
  return `${config.formEmbedBaseUrl}/${formId}`;
}
