"use client";

import { useCallback, useRef, useState } from "react";
import { readNdjsonStream } from "@/lib/stream/ndjson";
import type { ProgressEvent, ResearchRequest, ResearchResult } from "@/lib/research/types";

export type ResearchStatus = "idle" | "running" | "done" | "error";

export interface UseResearchState {
  status: ResearchStatus;
  progress: ProgressEvent[];
  result: ResearchResult | null;
  error: string | null;
}

export interface UseResearchApi extends UseResearchState {
  run: (request: ResearchRequest) => void;
  reset: () => void;
}

const initialState: UseResearchState = {
  status: "idle",
  progress: [],
  result: null,
  error: null,
};

/** Submits a research request and consumes the streaming NDJSON progress/result. */
export function useResearch(): UseResearchApi {
  const [state, setState] = useState<UseResearchState>(initialState);
  const abortRef = useRef<AbortController | null>(null);

  const run = useCallback((request: ResearchRequest) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ status: "running", progress: [], result: null, error: null });

    (async () => {
      try {
        const res = await fetch("/api/research", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(request),
          signal: controller.signal,
        });

        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? `Request failed (${res.status})`);
        }

        for await (const event of readNdjsonStream<ProgressEvent>(res)) {
          if (event.type === "result") {
            setState((prev) => ({ ...prev, status: "done", result: event.result }));
          } else if (event.type === "error") {
            setState((prev) => ({ ...prev, status: "error", error: event.message }));
          } else {
            setState((prev) => ({ ...prev, progress: [...prev.progress, event] }));
          }
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setState((prev) => ({
          ...prev,
          status: "error",
          error: err instanceof Error ? err.message : "Something went wrong",
        }));
      }
    })();
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState(initialState);
  }, []);

  return { ...state, run, reset };
}
