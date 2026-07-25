import { SearchXIcon, MessageSquareWarningIcon, ScaleIcon } from "lucide-react";

const PROBLEMS = [
  {
    icon: SearchXIcon,
    title: "Generic search",
    body: "Returns SEO pages. Not supervisory guidance.",
  },
  {
    icon: MessageSquareWarningIcon,
    title: "LLMs",
    body: "Generate convincing answers. Not verifiable evidence.",
  },
  {
    icon: ScaleIcon,
    title: "Compliance",
    body: "Requires sources. Not summaries.",
  },
];

export function ProblemStatement() {
  return (
    <section className="flex flex-col gap-10 px-6 py-16">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          The problem
        </p>
        <h2 className="text-2xl font-medium text-foreground">
          None of the existing options hold up in an audit
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
        {PROBLEMS.map((p) => (
          <div key={p.title} className="flex flex-col gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <p.icon className="size-4.5" />
            </div>
            <h3 className="text-sm font-medium text-foreground">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
