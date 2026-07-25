"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CitationRow } from "./citation-chip";
import { useEvidence } from "./evidence-context";
import { SectionHeading } from "./section-heading";
import type { ControlRecommendation } from "@/lib/research/types";
import { ShieldIcon, LibraryIcon, QuoteIcon } from "lucide-react";

export function ControlsSection({ controls }: { controls: ControlRecommendation[] }) {
  const { evidenceById, openEvidenceGroup } = useEvidence();
  if (controls.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        icon={ShieldIcon}
        title="Controls to consider before launch"
        subtitle="Practical governance recommendations grounded in the guidance above"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {controls.map((c, i) => {
          const topSource = c.citationIds.map((id) => evidenceById.get(id)).find(Boolean);
          const excerpt = topSource?.highlights[0] ?? topSource?.summary ?? null;

          return (
            <Card key={i} className="gap-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium text-foreground">{c.title}</h3>
                <Badge variant="secondary" className="shrink-0 font-normal">
                  {c.category}
                </Badge>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>

              {excerpt && (
                <blockquote className="flex gap-2 rounded-lg border border-border bg-muted/30 p-2.5 text-xs leading-relaxed text-foreground/80">
                  <QuoteIcon className="mt-0.5 size-3 shrink-0 text-muted-foreground" />
                  <span>{excerpt}</span>
                </blockquote>
              )}

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <CitationRow citationIds={c.citationIds} />
                {c.citationIds.length > 0 && (
                  <Button
                    variant="ghost"
                    size="xs"
                    className="gap-1 text-muted-foreground"
                    onClick={() => openEvidenceGroup(c.citationIds)}
                  >
                    <LibraryIcon className="size-3" />
                    View {c.citationIds.length} source{c.citationIds.length === 1 ? "" : "s"}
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
