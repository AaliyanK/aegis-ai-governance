import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTA() {
  return (
    <section className="flex flex-col items-center gap-5 px-6 py-20 text-center">
      <h2 className="max-w-lg text-2xl font-medium text-foreground sm:text-3xl">
        Get the evidence your governance review needs.
      </h2>
      <p className="max-w-md text-sm text-muted-foreground">
        Free to try. No account required. Results in under a minute.
      </p>
      <Link href="/research" className={cn(buttonVariants({ size: "lg" }), "gap-2 px-5")}>
        Run a research query
        <ArrowRightIcon className="size-4" />
      </Link>
    </section>
  );
}
