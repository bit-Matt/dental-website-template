import type { TemplateSlug } from "@/lib/config";
import { getGhlServerConfig } from "@/lib/config";
import { ghlRequest } from "@/lib/ghl/client";

export interface CreateContactInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes?: string;
  templateSlug: TemplateSlug;
}

interface CreateContactResponse {
  contact?: {
    id: string;
  };
  id?: string;
}

export async function createGhlContact(input: CreateContactInput): Promise<string> {
  const config = getGhlServerConfig();
  const payload = {
    locationId: config.locationId,
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    source: input.templateSlug,
    tags: config.tags[input.templateSlug],
    customFields: [
      {
        key: "notes",
        field_value: input.notes ?? "",
      },
    ],
  };

  const response = await ghlRequest<CreateContactResponse>("/contacts/", {
    method: "POST",
    body: payload,
  });

  const contactId = response.contact?.id ?? response.id;
  if (!contactId) {
    throw new Error("GHL contact response did not include an id.");
  }

  return contactId;
}
