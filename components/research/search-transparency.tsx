"use client";

import { useState } from "react";
import { TRUSTED_DOMAINS } from "@/lib/exa/domains";
import type { RetrievalSummary } from "@/lib/research/types";
import { cn } from "@/lib/utils";
import { CheckIcon, ChevronDownIcon, MinusIcon, TerminalIcon } from "lucide-react";

/** Shows Exa's work: the literal queries sent, which trusted domains actually returned something, and honest retrieved/used/filtered counts. */
export function SearchTransparency({ retrieval }: { retrieval: RetrievalSummary }) {
  const [expanded, setExpanded] = useState(false);
  const withResults = new Set(retrieval.domainsWithResults);

  return (
    <div className="rounded-xl border border-border bg-card/30">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        aria-expanded={expanded}
      >
        <span className="flex items-center gap-2 text-sm text-foreground">
          <TerminalIcon className="size-3.5 text-brand" />
          Search transparency
        </span>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          {retrieval.totalRetrieved} retrieved · {retrieval.totalUsed} used · {retrieval.totalFiltered} filtered
          <ChevronDownIcon className={cn("size-3.5 transition-transform", expanded && "rotate-180")} />
        </span>
      </button>

      {expanded && (
        <div className="flex flex-col gap-5 border-t border-border px-4 py-4">
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Search queries
            </h4>
            <div className="flex flex-col gap-1.5">
              {retrieval.queries.map((q) => (
                <div key={q.bucket} className="rounded-lg bg-muted/50 p-2.5">
                  <p className="text-[11px] text-muted-foreground">{q.label}</p>
                  <p className="font-mono text-xs leading-relaxed text-foreground/90">{q.query}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Domains searched
            </h4>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {TRUSTED_DOMAINS.map((d) => {
                const hit = withResults.has(d.domain);
                return (
                  <div
                    key={d.domain}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs",
                      hit ? "text-foreground" : "text-muted-foreground/50"
                    )}
                  >
                    {hit ? (
                      <CheckIcon className="size-3 text-success" />
                    ) : (
                      <MinusIcon className="size-3" />
                    )}
                    {d.domain}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            {retrieval.totalRetrieved} sources retrieved across {retrieval.domainsWithResults.length}{" "}
            domains · {retrieval.totalUsed} kept as most relevant · {retrieval.totalFiltered} filtered
            out as lower-relevance or unusable.
          </p>
        </div>
      )}
    </div>
  );
}
