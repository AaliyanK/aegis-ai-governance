import "server-only";
import { runResearchSearches, buildEvidencePool, rankAndFilterEvidence } from "@/lib/exa/search";
import { synthesizeFindings } from "@/lib/claude/synthesize";
import { TRUSTED_DOMAIN_HOSTNAMES } from "@/lib/exa/domains";
import type { ProgressEvent, ResearchRequest, ResearchResult } from "./types";

const BUCKET_STEP_ID: Record<string, string> = {
  guidance: "search-guidance",
  recent: "search-recent",
  enforcement: "search-enforcement",
};

/**
 * Runs the full pipeline (Exa search -> rank/filter -> Claude synthesis)
 * and emits progress events as each stage completes. Used by the streaming
 * API route; kept UI-agnostic so it could also power a CLI or a future
 * batch/monitor job.
 */
export async function* runResearchPipeline(
  request: ResearchRequest
): AsyncGenerator<ProgressEvent> {
  yield {
    type: "status",
    step: "start",
    message: `Searching ${TRUSTED_DOMAIN_HOSTNAMES.length} trusted regulatory sources...`,
    done: false,
  };

  const bucketEvents: ProgressEvent[] = [];

  const buckets = await runResearchSearches(request, (outcome) => {
    if (outcome.ok) {
      bucketEvents.push({
        type: "status",
        step: BUCKET_STEP_ID[outcome.bucket.bucket] ?? outcome.bucket.bucket,
        message: `${outcome.bucket.label} — ${outcome.bucket.results.length} result${
          outcome.bucket.results.length === 1 ? "" : "s"
        } found`,
        done: true,
        resultCount: outcome.bucket.results.length,
      });
    } else {
      bucketEvents.push({
        type: "warning",
        step: BUCKET_STEP_ID[outcome.bucket] ?? outcome.bucket,
        message: `${outcome.label} search failed — continuing with the remaining sources (${outcome.error})`,
      });
    }
  }).catch((err) => {
    throw err instanceof Error ? err : new Error(String(err));
  });

  yield {
    type: "status",
    step: "start",
    message: `Searched ${TRUSTED_DOMAIN_HOSTNAMES.length} trusted regulatory sources`,
    done: true,
  };

  // Bucket settlement order is nondeterministic; emit in the order they
  // actually resolved so the progress timeline reflects real timing.
  for (const event of bucketEvents) yield event;

  const retrieved = buildEvidencePool(buckets);

  if (retrieved.length === 0) {
    yield {
      type: "error",
      message:
        "No results found across trusted regulatory sources for this combination. Try broadening the jurisdiction or removing additional context.",
    };
    return;
  }

  yield {
    type: "status",
    step: "dedupe",
    message: `Deduplicated to ${retrieved.length} unique source${retrieved.length === 1 ? "" : "s"} across ${
      new Set(retrieved.map((e) => e.domain)).size
    } domains`,
    done: true,
  };

  const { kept: evidence, filteredOut } = rankAndFilterEvidence(retrieved);

  yield {
    type: "status",
    step: "rank",
    message:
      filteredOut.length > 0
        ? `Kept ${evidence.length} most relevant of ${retrieved.length} sources`
        : `All ${evidence.length} sources were relevant enough to keep`,
    done: true,
  };

  yield {
    type: "status",
    step: "synthesize",
    message: "Synthesizing findings from retrieved evidence...",
    done: false,
  };

  const findings = await synthesizeFindings(request, evidence);

  yield {
    type: "status",
    step: "synthesize",
    message: "Findings synthesized",
    done: true,
  };

  const result: ResearchResult = {
    request,
    generatedAt: new Date().toISOString(),
    evidence,
    retrieval: {
      queries: buckets.map((b) => ({ bucket: b.bucket, label: b.label, query: b.query })),
      domainsSearched: TRUSTED_DOMAIN_HOSTNAMES,
      domainsWithResults: Array.from(new Set(evidence.map((e) => e.domain))),
      totalRetrieved: retrieved.length,
      totalUsed: evidence.length,
      totalFiltered: filteredOut.length,
    },
    relevantGuidance: findings.relevantGuidance,
    whyItMatters: findings.whyItMatters,
    whatChanged: findings.whatChanged,
    controls: findings.controls,
    evidenceGaps: findings.evidenceGaps,
  };

  yield { type: "result", result };
}
