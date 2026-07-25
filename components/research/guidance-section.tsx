"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CitationRow } from "./citation-chip";
import { ConfidenceBadge } from "./confidence-badge";
import { useEvidence } from "./evidence-context";
import type { GuidanceFinding } from "@/lib/research/types";
import { SectionHeading } from "./section-heading";
import { BookOpenTextIcon, LibraryIcon, QuoteIcon } from "lucide-react";

export function GuidanceSection({ findings }: { findings: GuidanceFinding[] }) {
  const { evidenceById, openEvidenceGroup } = useEvidence();
  if (findings.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        icon={BookOpenTextIcon}
        title="Most relevant guidance"
        subtitle="What applies to this specific institution and agent type"
      />
      <div className="flex flex-col gap-3">
        {findings.map((f, i) => {
          const topSource = f.citationIds.map((id) => evidenceById.get(id)).find(Boolean);
          const excerpt = topSource?.highlights[0] ?? topSource?.summary ?? null;

          return (
            <Card key={i} className="gap-2 p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-medium text-foreground">{f.title}</h3>
                <ConfidenceBadge citationIds={f.citationIds} />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.summary}</p>

              {excerpt && (
                <blockquote className="flex gap-2 rounded-lg border border-border bg-muted/30 p-2.5 text-xs leading-relaxed text-foreground/80">
                  <QuoteIcon className="mt-0.5 size-3 shrink-0 text-muted-foreground" />
                  <span>{excerpt}</span>
                </blockquote>
              )}

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <CitationRow citationIds={f.citationIds} />
                {f.citationIds.length > 0 && (
                  <Button
                    variant="ghost"
                    size="xs"
                    className="gap-1 text-muted-foreground"
                    onClick={() => openEvidenceGroup(f.citationIds)}
                  >
                    <LibraryIcon className="size-3" />
                    View {f.citationIds.length} source{f.citationIds.length === 1 ? "" : "s"}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
