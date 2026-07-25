import {
  GlobeIcon,
  SearchIcon,
  ClockIcon,
  ClipboardListIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  HighlighterIcon,
  LibraryBigIcon,
  FileCheckIcon,
  ArrowDownIcon,
  ArrowRightIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const BEFORE_STEPS = [
  { icon: GlobeIcon, text: "Open sec.gov, finra.org, occ.gov, the Fed, CFPB — one tab at a time" },
  { icon: SearchIcon, text: "Ctrl+F through PDFs and bulletins hoping the right term is in there" },
  { icon: ClockIcon, text: "Manually check publish dates to know what's still current" },
  { icon: ClipboardListIcon, text: "Copy excerpts into a tracking doc, citing sources by hand" },
  { icon: RefreshCwIcon, text: "Redo all of it the next time guidance changes" },
];

const AFTER_STEPS = [
  { icon: SearchIcon, text: "Describe the institution, agent type, and jurisdiction" },
  { icon: ShieldCheckIcon, text: "Exa searches all 8 trusted sources in parallel, live" },
  { icon: HighlighterIcon, text: "Sources are ranked, filtered, and highlighted automatically" },
  { icon: LibraryBigIcon, text: "Findings arrive already cited — excerpt, date, link" },
  { icon: FileCheckIcon, text: "Re-run in seconds whenever guidance might have changed" },
];

function StepList({
  steps,
  variant,
}: {
  steps: { icon: React.ComponentType<{ className?: string }>; text: string }[];
  variant: "before" | "after";
}) {
  const isAfter = variant === "after";
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((s, i) => (
        <li key={i} className="flex items-start gap-3">
          <div
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-lg",
              isAfter ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground/70"
            )}
          >
            <s.icon className="size-3.5" />
          </div>
          <p
            className={cn(
              "pt-1 text-sm leading-relaxed",
              isAfter ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {s.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function BeforeAfter() {
  return (
    <section className="flex flex-col gap-10 px-6 py-16">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          The workflow
        </p>
        <h2 className="text-2xl font-medium text-foreground">From five open tabs to one brief</h2>
      </div>

      <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex flex-1 flex-col gap-5 rounded-2xl border border-border bg-card/20 p-6 opacity-80">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground">Doing this manually</h3>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
              Before
            </span>
          </div>
          <StepList steps={BEFORE_STEPS} variant="before" />
          <p className="mt-1 text-xs text-muted-foreground/70">Hours to days, per review</p>
        </div>

        <div className="flex items-center justify-center py-2 sm:px-4">
          <ArrowDownIcon className="size-5 text-muted-foreground/40 sm:hidden" />
          <ArrowRightIcon className="hidden size-5 text-muted-foreground/40 sm:block" />
        </div>

        <div className="flex flex-1 flex-col gap-5 rounded-2xl border border-brand/25 bg-brand/[0.04] p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">With Aegis</h3>
            <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[11px] text-brand">
              After
            </span>
          </div>
          <StepList steps={AFTER_STEPS} variant="after" />
          <p className="mt-1 text-xs text-brand">Under a minute, fully cited</p>
        </div>
      </div>
    </section>
  );
}
