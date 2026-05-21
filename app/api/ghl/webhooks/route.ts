import { NextResponse } from "next/server";

import { getGhlServerConfig } from "@/lib/config";

export async function POST(request: Request) {
  const config = getGhlServerConfig();
  const providedSecret = request.headers.get("x-ghl-webhook-secret");

  if (config.webhookSecret && providedSecret !== config.webhookSecret) {
    return NextResponse.json({ ok: false, error: "Invalid webhook secret." }, { status: 401 });
  }

  const payload = await request.json();

  // This endpoint intentionally stays lightweight so it can be extended
  // per workflow without coupling logic into the route itself.
  console.info("[ghl-webhook] received event", payload);

  return NextResponse.json({ ok: true }, { status: 200 });
}
