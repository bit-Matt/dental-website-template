import type { TemplateSlug } from "@/lib/config";
import { getGhlServerConfig } from "@/lib/config";
import { ghlRequest } from "@/lib/ghl/client";

export async function enrollContactInWorkflow(contactId: string, templateSlug: TemplateSlug): Promise<void> {
  const config = getGhlServerConfig();
  const workflowId = config.workflows[templateSlug];

  await ghlRequest(`/contacts/${contactId}/workflow/${workflowId}`, {
    method: "POST",
    body: {
      locationId: config.locationId,
    },
  });
}
