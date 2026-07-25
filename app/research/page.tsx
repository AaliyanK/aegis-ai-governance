import { ResearchWorkspace } from "@/components/research/research-workspace";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

export const metadata = {
  title: "Research | Aegis",
};

export default function ResearchPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-10 sm:py-14">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          Aegis
        </Link>
        <h1 className="text-2xl font-medium text-foreground">New research</h1>
        <p className="text-sm text-muted-foreground">
          Describe the AI system you&apos;re evaluating. We&apos;ll search trusted regulatory
          sources and return evidence-backed findings.
        </p>
      </div>

      <ResearchWorkspace />
    </main>
  );
}
