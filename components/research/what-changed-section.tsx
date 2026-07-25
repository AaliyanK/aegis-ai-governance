import { CitationRow } from "./citation-chip";
import { SectionHeading } from "./section-heading";
import type { ChangeFinding } from "@/lib/research/types";
import { HistoryIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function WhatChangedSection({ findings }: { findings: ChangeFinding[] }) {
  if (findings.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        icon={HistoryIcon}
        title="What changed recently"
        subtitle="Meaningful updates from the last 12 months"
      />
      <ol className="flex flex-col gap-3 border-l border-border pl-4">
        {findings.map((f, i) => (
          <li key={i} className="relative flex flex-col gap-1.5">
            <span className="absolute top-1.5 -left-[21px] size-2 rounded-full bg-brand" />
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm leading-relaxed text-foreground">{f.text}</p>
              {f.isRecent && (
                <Badge className="bg-warning/15 text-warning border-warning/20 border font-normal">
                  New
                </Badge>
              )}
            </div>
            <CitationRow citationIds={f.citationIds} />
          </li>
        ))}
      </ol>
    </section>
  );
}
