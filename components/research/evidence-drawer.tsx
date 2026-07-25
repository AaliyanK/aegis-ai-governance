"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SourceQualityBadge } from "./source-quality-badge";
import { FreshnessBadge } from "./freshness-badge";
import type { EvidenceItem } from "@/lib/research/types";
import { ExternalLinkIcon, QuoteIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function EvidenceEntry({ item }: { item: EvidenceItem }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <SourceQualityBadge tier={item.trustTier} />
          <FreshnessBadge publishedDate={item.publishedDate} />
        </div>
        <h3 className="text-base leading-snug font-medium text-foreground">{item.title}</h3>
        <p className="text-xs text-muted-foreground">
          {item.sourceName} · {item.domain}
        </p>
      </div>

      {item.summary && (
        <section className="flex flex-col gap-1.5">
          <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Summary
          </h4>
          <p className="text-sm leading-relaxed text-foreground">{item.summary}</p>
        </section>
      )}

      {item.highlights.length > 0 && (
        <section className="flex flex-col gap-2">
          <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Extracted excerpts
          </h4>
          <div className="flex flex-col gap-2">
            {item.highlights.map((h, i) => (
              <blockquote
                key={i}
                className="flex gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm leading-relaxed text-foreground"
              >
                <QuoteIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                <span>{h}</span>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {!item.summary && item.highlights.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Exa returned this source but no extractable excerpt — open the source directly to
          review it.
        </p>
      )}

      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-fit gap-2")}
      >
        Open source
        <ExternalLinkIcon className="size-3.5" />
      </a>
    </div>
  );
}

export function EvidenceDrawer({
  items,
  onOpenChange,
}: {
  items: EvidenceItem[];
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={items.length > 0} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md">
        {items.length > 0 && (
          <>
            <SheetHeader className="gap-1 border-b border-border pb-4">
              <SheetTitle>{items.length === 1 ? "Source" : `${items.length} sources`}</SheetTitle>
              <SheetDescription>
                {items.length === 1
                  ? "Retrieved and extracted by Exa."
                  : "Every source behind this finding, retrieved and extracted by Exa."}
              </SheetDescription>
            </SheetHeader>

            <ScrollArea className="flex-1 px-4">
              <div className="flex flex-col gap-6 pb-6">
                {items.map((item, i) => (
                  <div key={item.id} className="flex flex-col gap-4">
                    {i > 0 && <Separator />}
                    <EvidenceEntry item={item} />
                  </div>
                ))}
              </div>
            </ScrollArea>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
