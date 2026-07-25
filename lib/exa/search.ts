import "server-only";
import { exaSearch } from "./client";
import { TRUSTED_DOMAIN_HOSTNAMES, getDomainMeta } from "./domains";
import type { ExaSearchResultItem } from "./types";
import type { EvidenceItem, ResearchRequest, TrustTier } from "@/lib/research/types";

const RECENT_WINDOW_MONTHS = 12;
const MAX_EVIDENCE = 16;

const TIER_WEIGHT: Record<TrustTier, number> = {
  primary_regulator: 3,
  federal_guidance: 2,
  international: 1,
};

function subject(request: ResearchRequest): string {
  const ctx = request.additionalContext?.trim();
  return `a ${request.institutionType} deploying a ${request.agentType} (${request.jurisdiction})${
    ctx ? ` — additional context: ${ctx}` : ""
  }`;
}

function isoMonthsAgo(months: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() - months);
  return d.toISOString().slice(0, 10);
}

export type Bucket = "guidance" | "recent" | "enforcement";

export interface BucketQuery {
  bucket: Bucket;
  label: string;
  query: string;
}

/** The literal queries sent to Exa for this request — exposed so the UI can show real search transparency, not a paraphrase. */
export function buildQueries(request: ResearchRequest): BucketQuery[] {
  const who = subject(request);
  return [
    {
      bucket: "guidance",
      label: "Relevant guidance",
      query: `Regulatory guidance, supervisory expectations, and risk management standards for ${who}`,
    },
    {
      bucket: "recent",
      label: "Recent changes",
      query: `Recent updates, bulletins, statements, or new guidance on artificial intelligence, model risk, or AI governance affecting ${who}`,
    },
    {
      bucket: "enforcement",
      label: "Enforcement & risk alerts",
      query: `Enforcement actions, risk alerts, or supervisory findings related to AI systems, internal AI assistants, or model risk management at ${who}`,
    },
  ];
}

export interface SearchBucketResult {
  bucket: Bucket;
  label: string;
  query: string;
  results: ExaSearchResultItem[];
}

export type BucketOutcome =
  | { ok: true; bucket: SearchBucketResult }
  | { ok: false; bucket: Bucket; label: string; error: string };

/**
 * Three targeted, domain-scoped Exa searches that together cover the five
 * questions the product answers. Each requests highlights + a query-scoped
 * summary inline via `contents`, so no second contents round-trip is needed.
 *
 * `onBucketSettled` fires as soon as each individual search resolves (not
 * batched), which is what lets the UI stream per-source progress instead of
 * waiting for the slowest of the three calls.
 */
export async function runResearchSearches(
  request: ResearchRequest,
  onBucketSettled?: (outcome: BucketOutcome) => void
): Promise<SearchBucketResult[]> {
  const queries = buildQueries(request);
  const byBucket = Object.fromEntries(queries.map((q) => [q.bucket, q])) as Record<
    Bucket,
    BucketQuery
  >;

  const track = (bucket: Bucket, promise: Promise<SearchBucketResult>) =>
    promise
      .then((result) => {
        onBucketSettled?.({ ok: true, bucket: result });
        return result;
      })
      .catch((err: unknown) => {
        const error = err instanceof Error ? err.message : String(err);
        onBucketSettled?.({ ok: false, bucket, label: byBucket[bucket].label, error });
        throw err;
      });

  const guidance = track(
    "guidance",
    exaSearch({
      query: byBucket.guidance.query,
      type: "auto",
      numResults: 8,
      includeDomains: TRUSTED_DOMAIN_HOSTNAMES,
      contents: {
        highlights: { query: `guidance relevant to ${byBucket.guidance.query}`, numSentences: 2, highlightsPerUrl: 2 },
        summary: { query: `What does this source say that is relevant here?` },
      },
    }).then((r) => ({ ...byBucket.guidance, results: r.results }))
  );

  const recent = track(
    "recent",
    exaSearch({
      query: byBucket.recent.query,
      type: "auto",
      numResults: 8,
      includeDomains: TRUSTED_DOMAIN_HOSTNAMES,
      startPublishedDate: isoMonthsAgo(RECENT_WINDOW_MONTHS),
      contents: {
        highlights: { query: `what changed or was newly published`, numSentences: 2, highlightsPerUrl: 2 },
        summary: { query: `What is new or changed here that is relevant?` },
      },
    }).then((r) => ({ ...byBucket.recent, results: r.results }))
  );

  const enforcement = track(
    "enforcement",
    exaSearch({
      query: byBucket.enforcement.query,
      type: "auto",
      numResults: 6,
      includeDomains: TRUSTED_DOMAIN_HOSTNAMES,
      contents: {
        highlights: { query: `enforcement or risk findings`, numSentences: 2, highlightsPerUrl: 2 },
        summary: { query: `What enforcement action or risk finding is described here, and why would it matter?` },
      },
    }).then((r) => ({ ...byBucket.enforcement, results: r.results }))
  );

  const settled = await Promise.allSettled([guidance, recent, enforcement]);

  const buckets: SearchBucketResult[] = [];
  const errors: string[] = [];
  for (const outcome of settled) {
    if (outcome.status === "fulfilled") {
      buckets.push(outcome.value);
    } else {
      errors.push(outcome.reason instanceof Error ? outcome.reason.message : String(outcome.reason));
    }
  }

  if (buckets.length === 0) {
    throw new Error(`All Exa searches failed: ${errors.join("; ")}`);
  }

  return buckets;
}

/** Merges the three search buckets into a single deduplicated evidence pool keyed by URL. */
export function buildEvidencePool(buckets: SearchBucketResult[]): EvidenceItem[] {
  const byUrl = new Map<string, EvidenceItem>();
  let counter = 0;

  for (const { bucket, results } of buckets) {
    for (const item of results) {
      const meta = getDomainMeta(item.url);
      if (!meta) continue; // defensive: only ever show sources from the trusted allowlist

      const existing = byUrl.get(item.url);
      const highlights = item.highlights ?? [];
      const relevance =
        item.highlightScores && item.highlightScores.length > 0
          ? item.highlightScores.reduce((a, b) => a + b, 0) / item.highlightScores.length
          : null;

      if (existing) {
        for (const h of highlights) {
          if (!existing.highlights.includes(h)) existing.highlights.push(h);
        }
        continue;
      }

      counter += 1;
      byUrl.set(item.url, {
        id: `ev-${counter}`,
        title: item.title?.trim() || item.url,
        url: item.url,
        domain: meta.domain,
        sourceName: meta.name,
        trustTier: meta.tier,
        publishedDate: item.publishedDate,
        highlights,
        summary: item.summary?.trim() || null,
        relevance,
        bucket,
      });
    }
  }

  return Array.from(byUrl.values());
}

export interface RankedEvidence {
  kept: EvidenceItem[];
  filteredOut: EvidenceItem[];
}

/**
 * Real (not decorative) relevance filtering: scores each source by trust
 * tier + Exa's highlight relevance, drops sources with no usable excerpt at
 * all, and caps the pool to the strongest MAX_EVIDENCE sources. The counts
 * this produces are what the Search Transparency panel shows as
 * "retrieved / used / filtered" — they have to come from here, not from
 * invented copy, or the "no hallucination" pitch would be self-defeating.
 */
export function rankAndFilterEvidence(evidence: EvidenceItem[]): RankedEvidence {
  const usable = evidence.filter((e) => e.highlights.length > 0 || e.summary);
  const unusable = evidence.filter((e) => e.highlights.length === 0 && !e.summary);

  const scored = usable
    .map((e) => ({ item: e, score: TIER_WEIGHT[e.trustTier] + (e.relevance ?? 0.5) }))
    .sort((a, b) => b.score - a.score);

  const kept = scored.slice(0, MAX_EVIDENCE).map((s) => s.item);
  const filteredOut = [...scored.slice(MAX_EVIDENCE).map((s) => s.item), ...unusable];

  return { kept, filteredOut };
}
