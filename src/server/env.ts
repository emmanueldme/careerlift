if (typeof window !== "undefined") {
  throw new Error("src/server/env.ts must only be imported on the server.");
}

export const APPROVED_ENV_KEYS = [
  "DATABASE_URL",
  "AUTH_SECRET",
  "EMAIL_PROVIDER_API_KEY",
  "GEMINI_API_KEY",
  "DEEPSEEK_API_KEY",
  "RATE_LIMIT_HMAC_SECRET",
] as const;

export type ApprovedEnvKey = (typeof APPROVED_ENV_KEYS)[number];

/**
 * Reads an approved server-only environment variable without logging its value.
 * Returns undefined when unset so build-time checks do not require live secrets.
 */
export function getOptionalServerEnv(key: ApprovedEnvKey): string | undefined {
  const value = process.env[key];
  return value && value.length > 0 ? value : undefined;
}

/**
 * Requires an approved server-only environment variable at runtime.
 * Never includes the secret value in thrown errors.
 */
export function requireServerEnv(key: ApprovedEnvKey): string {
  const value = getOptionalServerEnv(key);
  if (!value) {
    throw new Error(`Missing required server environment variable: ${key}`);
  }
  return value;
}
