import { getOptionalServerEnv } from "@/server/env";

if (typeof window !== "undefined") {
  throw new Error("src/server/ai/index.ts must only be imported on the server.");
}

export type AiProviderName = "gemini" | "deepseek";

export type AiStep =
  | "media_extraction"
  | "cv_coaching"
  | "cover_letter_generation";

export interface AiProviderAvailability {
  provider: AiProviderName;
  configured: boolean;
  /** DeepSeek fallback is restricted to post-extraction text steps only. */
  supportsMultimodal: boolean;
}

/**
 * Foundational server-only AI boundary placeholder.
 * Routing, quota checks, prompt isolation, and SDK calls are intentionally
 * deferred to a later implementation phase.
 */
export function getAiProviderAvailability(): readonly AiProviderAvailability[] {
  return [
    {
      provider: "gemini",
      configured: Boolean(getOptionalServerEnv("GEMINI_API_KEY")),
      supportsMultimodal: true,
    },
    {
      provider: "deepseek",
      configured: Boolean(getOptionalServerEnv("DEEPSEEK_API_KEY")),
      supportsMultimodal: false,
    },
  ];
}
