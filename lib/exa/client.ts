import "server-only";
import { ExaApiError, type ExaSearchRequest, type ExaSearchResponse } from "./types";

const EXA_BASE_URL = "https://api.exa.ai";
const DEFAULT_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 2;

function getApiKey(): string {
  const key = process.env.EXA_API_KEY;
  if (!key) {
    throw new ExaApiError(
      "EXA_API_KEY is not set. Add it to .env.local before running a search."
    );
  }
  return key;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Thin, typed wrapper around Exa's /search endpoint with timeout handling
 * and bounded retries on transient (429/5xx/network) failures.
 */
export async function exaSearch(
  request: ExaSearchRequest
): Promise<ExaSearchResponse> {
  const apiKey = getApiKey();
  let lastError: ExaApiError | null = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const res = await fetch(`${EXA_BASE_URL}/search`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify(request),
        signal: controller.signal,
      });

      if (!res.ok) {
        const retryable = res.status === 429 || res.status >= 500;
        const bodyText = await res.text().catch(() => "");
        lastError = new ExaApiError(
          `Exa search failed (${res.status}): ${bodyText.slice(0, 300)}`,
          res.status,
          retryable
        );
        if (retryable && attempt < MAX_RETRIES) {
          await sleep(2 ** attempt * 400);
          continue;
        }
        throw lastError;
      }

      return (await res.json()) as ExaSearchResponse;
    } catch (err) {
      if (err instanceof ExaApiError) throw err;
      const isAbort = err instanceof Error && err.name === "AbortError";
      lastError = new ExaApiError(
        isAbort ? "Exa search timed out" : `Exa search network error: ${(err as Error).message}`,
        undefined,
        true
      );
      if (attempt < MAX_RETRIES) {
        await sleep(2 ** attempt * 400);
        continue;
      }
      throw lastError;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError ?? new ExaApiError("Exa search failed for an unknown reason");
}
