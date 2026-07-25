import { TRUSTED_DOMAINS } from "@/lib/exa/domains";

export function TrustedSourcesStrip() {
  return (
    <div className="flex flex-col items-center gap-3 border-y border-border py-6">
      <p className="text-xs tracking-wide text-muted-foreground uppercase">
        Searched live, every time — no other sources
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
        {TRUSTED_DOMAINS.map((d) => (
          <span key={d.domain} className="text-sm font-medium text-muted-foreground/80">
            {d.domain}
          </span>
        ))}
      </div>
    </div>
  );
}
