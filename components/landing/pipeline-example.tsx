import { PipelineDiagram } from "@/components/research/pipeline-diagram";
import { SourceQualityBadge } from "@/components/research/source-quality-badge";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QuoteIcon, ShieldIcon } from "lucide-react";
import { EXAMPLE_RUN } from "@/lib/landing/example-run";

export function PipelineExample() {
  const r = EXAMPLE_RUN;

  return (
    <section id="see-it-work" className="flex flex-col items-center gap-10 px-6 py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="text-2xl font-medium text-foreground">See it work</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          A real run from this app&apos;s own pipeline — not a mockup.
        </p>
        <PipelineDiagram className="mt-2" />
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <Badge variant="secondary" className="font-normal">
          Real captured example
        </Badge>
        <h3 className="text-lg font-medium text-foreground">
          {r.institutionType} · {r.agentType} · {r.jurisdiction}
        </h3>
        <p className="text-sm text-muted-foreground">
          {r.totalRetrieved} regulator pages retrieved across {r.domainsWithResults.length} trusted
          domains · {r.totalUsed} kept as most relevant
        </p>
      </div>

      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <Card className="gap-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <h4 className="text-sm font-medium text-foreground">Top finding</h4>
            <SourceQualityBadge tier={r.topGuidance.trustTier} className="shrink-0" />
          </div>
          <p className="text-xs font-medium text-foreground/90">{r.topGuidance.title}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{r.topGuidance.summary}</p>
          <blockquote className="flex gap-2 rounded-lg border border-border bg-muted/30 p-2.5 text-xs leading-relaxed text-foreground/80">
            <QuoteIcon className="mt-0.5 size-3 shrink-0 text-muted-foreground" />
            <span>{r.topGuidance.excerpt}</span>
          </blockquote>
          <p className="text-xs text-muted-foreground">
            {r.topGuidance.sourceName} · {r.topGuidance.domain}
          </p>
        </Card>

        <Card className="gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-medium text-foreground">Recommendation</h4>
            <Badge variant="secondary" className="shrink-0 gap-1 font-normal">
              <ShieldIcon className="size-3" />
              {r.topControl.category}
            </Badge>
          </div>
          <p className="text-xs font-medium text-foreground/90">{r.topControl.title}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {r.topControl.description}
          </p>
        </Card>
      </div>
    </section>
  );
}
