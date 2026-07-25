import "server-only";
import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

/** Lazily-constructed singleton so a missing key only errors when synthesis actually runs. */
export function getAnthropicClient(): Anthropic {
  if (client) return client;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Add it to .env.local before running a search."
    );
  }
  client = new Anthropic({ apiKey, maxRetries: 2, timeout: 60_000 });
  return client;
}

export const SYNTHESIS_MODEL = "claude-sonnet-5";
