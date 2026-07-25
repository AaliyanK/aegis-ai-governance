import {
  SearchIcon,
  ShieldCheckIcon,
  HighlighterIcon,
  LibraryBigIcon,
  FileCheckIcon,
  ChevronRightIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { icon: SearchIcon, label: "Search query" },
  { icon: ShieldCheckIcon, label: "Official sources" },
  { icon: HighlighterIcon, label: "Highlights" },
  { icon: LibraryBigIcon, label: "Evidence" },
  { icon: FileCheckIcon, label: "Governance report" },
];

/** The retrieval pipeline made literal: this is the whole pitch in one strip. */
export function PipelineDiagram({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-1.5 sm:gap-2", className)}>
      {STEPS.map((s, i) => (
        <div key={s.label} className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1.5 text-xs text-muted-foreground">
            <s.icon className="size-3.5 text-brand" />
            {s.label}
          </div>
          {i < STEPS.length - 1 && (
            <ChevronRightIcon className="size-3.5 shrink-0 text-muted-foreground/40" />
          )}
        </div>
      ))}
    </div>
  );
}
