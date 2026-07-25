"use client";

import { SectionHeading } from "./section-heading";
import { SourceQualityBadge } from "./source-quality-badge";
import { FreshnessBadge } from "./freshness-badge";
import { useEvidence } from "./evidence-context";
import type { EvidenceItem } from "@/lib/research/types";
import { LibraryBigIcon } from "lucide-react";
import { TIER_LABEL } from "@/lib/exa/domains";
import type { TrustTier } from "@/lib/research/types";

const TIER_ORDER: TrustTier[] = ["primary_regulator", "federal_guidance", "international"];

export function SourcesPanel({ evidence }: { evidence: EvidenceItem[] }) {
  const { openEvidence } = useEvidence();
  if (evidence.length === 0) return null;

  const byTier = TIER_ORDER.map((tier) => ({
    tier,
    items: evidence.filter((e) => e.trustTier === tier),
  })).filter((g) => g.items.length > 0);

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        icon={LibraryBigIcon}
        title="Show the evidence"
        subtitle={`Every source retrieved from ${new Set(evidence.map((e) => e.domain)).size} trusted domains, grouped by authority`}
      />
      <div className="flex flex-col gap-5">
        {byTier.map(({ tier, items }) => (
          <div key={tier} className="flex flex-col gap-2">
            <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {TIER_LABEL[tier]}
            </h3>
            <div className="flex flex-col divide-y divide-border rounded-xl border border-border">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openEvidence(item.id)}
                  className="flex flex-col gap-1.5 p-3.5 text-left transition-colors hover:bg-muted/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <SourceQualityBadge tier={item.trustTier} className="shrink-0" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{item.domain}</span>
                    <span aria-hidden>·</span>
                    <FreshnessBadge publishedDate={item.publishedDate} className="border-0 bg-transparent px-0 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
