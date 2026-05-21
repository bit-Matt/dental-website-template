import { getGhlServerConfig } from "@/lib/config";

interface GhlRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

export async function ghlRequest<TResponse>(
  endpoint: string,
  options: GhlRequestOptions = {}
): Promise<TResponse> {
  const config = getGhlServerConfig();
  const method = options.method ?? "GET";
  const url = `${config.baseUrl}${endpoint}`;

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${config.privateToken}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GHL request failed (${response.status}): ${errorText}`);
  }

  if (response.status === 204) {
    return {} as TResponse;
  }

  return (await response.json()) as TResponse;
}
