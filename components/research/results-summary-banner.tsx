import { relativeDate } from "@/lib/utils";
import type { EvidenceItem } from "@/lib/research/types";
import { FolderCheckIcon } from "lucide-react";

const MANIFEST = [
  "Relevant Guidance",
  "Recent Changes",
  "Evidence",
  "Governance Controls",
  "Sources",
];

function mostRecentPublishedDate(evidence: EvidenceItem[]): string | null {
  const dates = evidence
    .map((e) => e.publishedDate)
    .filter((d): d is string => Boolean(d))
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  return dates[0] ?? null;
}

export function ResultsSummaryBanner({
  generatedAt,
  evidence,
}: {
  generatedAt: string;
  evidence: EvidenceItem[];
}) {
  const newest = mostRecentPublishedDate(evidence);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <FolderCheckIcon className="size-4 text-brand" />
        AI Launch Evidence Pack
      </div>
      <p className="text-xs text-muted-foreground">
        Research completed {new Date(generatedAt).toLocaleTimeString()} · {evidence.length} live
        documents searched
        {newest && <> · Newest guidance: {relativeDate(newest).replace("Published ", "")}</>}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {MANIFEST.map((m) => (
          <span
            key={m}
            className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[11px] text-muted-foreground"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
