import { NextResponse } from "next/server";

import { TEMPLATE_SLUGS, type TemplateSlug } from "@/lib/config";
import { createGhlContact } from "@/lib/ghl/contacts";
import { enrollContactInWorkflow } from "@/lib/ghl/workflows";

interface ContactRequestBody {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  notes?: string;
  templateSlug?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as ContactRequestBody;
  const templateSlug = body.templateSlug as TemplateSlug;

  if (
    !body.firstName ||
    !body.lastName ||
    !body.email ||
    !body.phone ||
    !templateSlug ||
    !TEMPLATE_SLUGS.includes(templateSlug)
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid payload. Required fields: firstName, lastName, email, phone, templateSlug." },
      { status: 400 }
    );
  }

  try {
    const contactId = await createGhlContact({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      notes: body.notes ?? "",
      templateSlug,
    });

    await enrollContactInWorkflow(contactId, templateSlug);

    return NextResponse.json({ ok: true, contactId }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: "Failed to create contact in GHL.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 502 }
    );
  }
}
