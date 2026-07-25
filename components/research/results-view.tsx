import { EvidenceProvider } from "./evidence-context";
import { GuidanceSection } from "./guidance-section";
import { WhyItMattersSection } from "./why-it-matters-section";
import { WhatChangedSection } from "./what-changed-section";
import { ControlsSection } from "./controls-section";
import { SourcesPanel } from "./sources-panel";
import { EvidenceGaps } from "./evidence-gaps";
import type { ResearchResult } from "@/lib/research/types";
import { Separator } from "@/components/ui/separator";

export function ResultsView({ result }: { result: ResearchResult }) {
  return (
    <EvidenceProvider evidence={result.evidence}>
      <div className="flex flex-col gap-8">
        <EvidenceGaps gaps={result.evidenceGaps} />
        <GuidanceSection findings={result.relevantGuidance} />
        <Separator />
        <WhyItMattersSection
          text={result.whyItMatters.text}
          citationIds={result.whyItMatters.citationIds}
        />
        <Separator />
        <WhatChangedSection findings={result.whatChanged} />
        <Separator />
        <ControlsSection controls={result.controls} />
        <Separator />
        <SourcesPanel evidence={result.evidence} />
      </div>
    </EvidenceProvider>
  );
}
