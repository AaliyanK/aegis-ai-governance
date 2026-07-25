import { Badge } from "@/components/ui/badge";
import { relativeDate, isWithinDays, cn } from "@/lib/utils";
import { ClockIcon, SparklesIcon } from "lucide-react";

export function FreshnessBadge({
  publishedDate,
  className,
}: {
  publishedDate: string | null;
  className?: string;
}) {
  const isNew = isWithinDays(publishedDate, 60);

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1 border font-normal text-muted-foreground",
        isNew && "border-warning/30 bg-warning/10 text-warning",
        className
      )}
    >
      {isNew ? <SparklesIcon className="size-3" /> : <ClockIcon className="size-3" />}
      {relativeDate(publishedDate)}
    </Badge>
  );
}
