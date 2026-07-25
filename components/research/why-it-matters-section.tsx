import { Card } from "@/components/ui/card";
import { CitationRow } from "./citation-chip";
import { SectionHeading } from "./section-heading";
import { LightbulbIcon } from "lucide-react";

export function WhyItMattersSection({
  text,
  citationIds,
}: {
  text: string;
  citationIds: string[];
}) {
  if (!text) return null;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        icon={LightbulbIcon}
        title="Why it matters"
        subtitle="Practical implications, in plain English"
      />
      <Card className="gap-3 p-4">
        <p className="text-sm leading-relaxed text-foreground">{text}</p>
        <CitationRow citationIds={citationIds} />
      </Card>
    </section>
  );
}
