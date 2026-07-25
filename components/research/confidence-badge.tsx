"use client";

import { useEvidence } from "./evidence-context";
import { cn } from "@/lib/utils";

/** Evidence-strength indicator derived from how many sources back a finding and their trust tier — never a fabricated "confidence score". */
export function ConfidenceBadge({ citationIds }: { citationIds: string[] }) {
  const { evidenceById } = useEvidence();
  const items = citationIds.map((id) => evidenceById.get(id)).filter(Boolean);
  const hasPrimary = items.some((i) => i?.trustTier === "primary_regulator");
  const count = items.length;

  const strong = count >= 2 && hasPrimary;
  const label = strong
    ? "Strong evidence"
    : count >= 1
      ? "Limited evidence"
      : "Unsupported";

  return (
    <span
      className={cn(
        "text-[11px] font-medium",
        strong ? "text-success" : count >= 1 ? "text-muted-foreground" : "text-destructive"
      )}
    >
      {label} · {count} source{count === 1 ? "" : "s"}
    </span>
  );
}
