import Link from "next/link";
import { Hero } from "@/components/landing/hero";
import { TrustedSourcesStrip } from "@/components/landing/trusted-sources-strip";
import { ProblemStatement } from "@/components/landing/problem-statement";
import { BeforeAfter } from "@/components/landing/before-after";
import { PipelineExample } from "@/components/landing/pipeline-example";
import { CTA } from "@/components/landing/cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-sm font-medium tracking-wide text-foreground">Aegis</span>
        <Link href="/research" className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
          Run research
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
        <Hero />
        <TrustedSourcesStrip />
        <ProblemStatement />
        <BeforeAfter />
        <PipelineExample />
        <CTA />
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-8 text-xs text-muted-foreground">
        <p>
          Aegis is a research aid, not legal advice, and is not affiliated with any regulator.
          Retrieval powered by Exa. Verify every citation against the primary source before
          relying on it.
        </p>
      </footer>
    </div>
  );
}
