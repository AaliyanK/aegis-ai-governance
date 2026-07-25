import { TriangleAlertIcon } from "lucide-react";

export function EvidenceGaps({ gaps }: { gaps: string[] }) {
  if (gaps.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-warning/25 bg-warning/5 p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-warning">
        <TriangleAlertIcon className="size-4" />
        Evidence gaps
      </div>
      <ul className="flex flex-col gap-1 text-sm text-foreground/90">
        {gaps.map((g, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-warning">·</span>
            {g}
          </li>
        ))}
      </ul>
    </div>
  );
}
