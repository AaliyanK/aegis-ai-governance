import { Badge } from "@/components/ui/badge";
import { TIER_LABEL } from "@/lib/exa/domains";
import type { TrustTier } from "@/lib/research/types";
import { cn } from "@/lib/utils";
import { ShieldCheckIcon, LandmarkIcon, GlobeIcon } from "lucide-react";

const TIER_ICON: Record<TrustTier, React.ComponentType<{ className?: string }>> = {
  primary_regulator: ShieldCheckIcon,
  federal_guidance: LandmarkIcon,
  international: GlobeIcon,
};

const TIER_CLASS: Record<TrustTier, string> = {
  primary_regulator: "bg-success/15 text-success border-success/20",
  federal_guidance: "bg-brand/15 text-brand border-brand/20",
  international: "bg-muted text-muted-foreground border-border",
};

export function SourceQualityBadge({ tier, className }: { tier: TrustTier; className?: string }) {
  const Icon = TIER_ICON[tier];
  return (
    <Badge
      variant="outline"
      className={cn("gap-1 border font-normal", TIER_CLASS[tier], className)}
    >
      <Icon className="size-3" />
      {TIER_LABEL[tier]}
    </Badge>
  );
}
