import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-6 px-6 pt-20 pb-16 text-center sm:pt-28">
      <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
        <span className="size-1.5 rounded-full bg-success" />
        AI Governance Research, powered by Exa
      </div>

      <h1 className="max-w-3xl text-4xl leading-[1.1] font-medium text-balance text-foreground sm:text-6xl">
        Show your work before you approve that AI assistant.
      </h1>

      <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Search trusted regulators in seconds. Generate an evidence-backed governance brief. Every
        recommendation links directly to its source.
      </p>

      <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
        <Link href="/research" className={cn(buttonVariants({ size: "lg" }), "gap-2 px-5")}>
          Run a research query
          <ArrowRightIcon className="size-4" />
        </Link>
        <a
          href="#see-it-work"
          className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "px-5")}
        >
          See it work
        </a>
      </div>
    </section>
  );
}
