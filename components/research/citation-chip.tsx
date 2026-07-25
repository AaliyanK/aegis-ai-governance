"use client";

import { useEvidence } from "./evidence-context";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/** Small clickable numbered chip that opens the Evidence Drawer for one source. */
export function CitationChip({ id, index }: { id: string; index: number }) {
  const { evidenceById, openEvidence } = useEvidence();
  const item = evidenceById.get(id);
  if (!item) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        onClick={() => openEvidence(id)}
        className={cn(
          "inline-flex size-4.5 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-[10px] font-medium text-brand transition-colors hover:bg-brand/20"
        )}
        aria-label={`View source: ${item.title}`}
      >
        {index}
      </TooltipTrigger>
      <TooltipContent>
        <p className="max-w-56 text-xs">
          {item.sourceName} — {item.title}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

/** Renders a row of citation chips for a list of evidence ids, numbered by global evidence order. */
export function CitationRow({ citationIds }: { citationIds: string[] }) {
  const { evidenceById } = useEvidence();
  const allIds = Array.from(evidenceById.keys());

  if (citationIds.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {citationIds.map((id) => (
        <CitationChip key={id} id={id} index={allIds.indexOf(id) + 1} />
      ))}
    </div>
  );
}
