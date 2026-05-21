const missingEnvErrors = new Set<string>();

export function readRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    missingEnvErrors.add(name);
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function readOptionalEnv(name: string): string | undefined {
  return process.env[name];
}

export function assertNoMissingEnvVars(): void {
  if (missingEnvErrors.size === 0) {
    return;
  }

  throw new Error(
    `Missing required environment variables: ${Array.from(missingEnvErrors).join(", ")}`
  );
}
