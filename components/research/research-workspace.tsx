"use client";

import { useResearch } from "@/hooks/useResearch";
import { ResearchForm } from "./research-form";
import { SearchProgress } from "./search-progress";
import { ResultsView } from "./results-view";
import { ResultsSummaryBanner } from "./results-summary-banner";
import { SearchTransparency } from "./search-transparency";
import { Button } from "@/components/ui/button";
import { RotateCcwIcon, TriangleAlertIcon } from "lucide-react";
import type { ResearchRequest } from "@/lib/research/types";

export function ResearchWorkspace({ defaults }: { defaults?: Partial<ResearchRequest> }) {
  const { status, progress, result, error, run, reset } = useResearch();

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl border border-border bg-card/40 p-6">
        <ResearchForm onSubmit={run} isRunning={status === "running"} defaults={defaults} />
      </div>

      {(status === "running" || progress.length > 0) && status !== "idle" && (
        <SearchProgress events={progress} isRunning={status === "running"} />
      )}

      {status === "error" && error && (
        <div className="flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-4">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div className="flex flex-col gap-2">
            <p className="text-sm text-destructive">{error}</p>
            <Button size="sm" variant="outline" onClick={reset} className="w-fit gap-1.5">
              <RotateCcwIcon className="size-3.5" />
              Try again
            </Button>
          </div>
        </div>
      )}

      {status === "done" && result && (
        <>
          <div className="flex items-start justify-between gap-4">
            <ResultsSummaryBanner generatedAt={result.generatedAt} evidence={result.evidence} />
            <Button size="sm" variant="ghost" onClick={reset} className="shrink-0 gap-1.5">
              <RotateCcwIcon className="size-3.5" />
              New research
            </Button>
          </div>
          <SearchTransparency retrieval={result.retrieval} />
          <ResultsView result={result} />
        </>
      )}
    </div>
  );
}
