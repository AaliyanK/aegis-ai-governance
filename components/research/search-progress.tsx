"use client";

import type { ProgressEvent } from "@/lib/research/types";
import { cn } from "@/lib/utils";
import { CheckIcon, Loader2Icon, TriangleAlertIcon } from "lucide-react";

export function SearchProgress({
  events,
  isRunning,
}: {
  events: ProgressEvent[];
  isRunning: boolean;
}) {
  type VisibleEvent = Extract<ProgressEvent, { type: "status" | "warning" }>;

  // A step can emit an in-progress event followed later by its resolved
  // (done/warning) event — keep only the latest per step so a completed
  // step never keeps showing a permanent spinner, while preserving the
  // order each step first appeared in.
  const byStep = new Map<string, VisibleEvent>();
  const order: string[] = [];
  for (const e of events) {
    if (e.type !== "status" && e.type !== "warning") continue;
    if (!byStep.has(e.step)) order.push(e.step);
    byStep.set(e.step, e);
  }
  const visible = order.map((step) => byStep.get(step)!);
  if (visible.length === 0 && !isRunning) return null;

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border bg-card/50 p-4">
      {visible.map((event, i) => {
        const isWarning = event.type === "warning";
        const isDone = event.type === "status" && event.done;
        return (
          <div key={i} className="flex items-start gap-2.5 text-sm">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
              {isWarning ? (
                <TriangleAlertIcon className="size-3.5 text-warning" />
              ) : isDone ? (
                <CheckIcon className="size-3.5 text-success" />
              ) : (
                <Loader2Icon className="size-3.5 animate-spin text-muted-foreground" />
              )}
            </span>
            <span
              className={cn(
                "leading-relaxed",
                isWarning ? "text-warning" : isDone ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {event.message}
            </span>
          </div>
        );
      })}
      {isRunning && visible.length > 0 && visible.every((e) => e.type === "status" && e.done) && (
        <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
            <Loader2Icon className="size-3.5 animate-spin" />
          </span>
          Working...
        </div>
      )}
    </div>
  );
}
