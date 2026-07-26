# Aegis — AI Governance Research, powered by Exa

**Live demo:** [aegis-ai-governance.vercel.app](https://aegis-ai-governance.vercel.app)

Aegis is an evidence-backed research assistant for Financial Services compliance, risk, and AI-governance teams. Before a bank, broker-dealer, or asset manager approves an internal AI assistant, someone has to answer: *what regulatory guidance applies, what changed recently, and what controls should be in place first?* That research currently means manually checking SEC, FINRA, OCC, the Fed, CFPB, and other regulator sites one tab at a time. Aegis does it live, in under a minute, with every claim traceable to a real source.

## The core idea

This is not a chatbot wrapper. The product is built around a specific division of labor:

- **Exa does 100% of the retrieval** — three targeted, domain-scoped searches (relevant guidance, recent changes, enforcement/risk alerts) run in parallel, restricted to a trusted allowlist (`sec.gov`, `finra.org`, `occ.gov`, `federalreserve.gov`, `consumerfinance.gov`, `nist.gov`, `whitehouse.gov`, `bis.org`), with highlights and summaries pulled inline via Exa's `contents` API.
- **A real relevance/trust-tier filter** ranks and caps the retrieved sources — the "retrieved / used / filtered" counts shown in the UI's Search Transparency panel are computed from this step, not decorative copy.
- **Claude only writes prose from what Exa found.** It never sees anything Exa didn't return, must cite a source id for every substantive claim, and is instructed to say plainly when evidence is thin rather than invent coverage.
- **A citation guardrail** runs after synthesis: any citation id Claude emits that isn't actually in the evidence pool gets dropped before it ever reaches the UI.

The result: generation is commoditized, retrieval is the hard and valuable part — which is the whole point of building this on Exa.

## What it shows

- **Search Transparency** — the literal search queries sent, which of the 8 trusted domains actually returned results, and honest retrieved/used/filtered counts
- **Evidence-backed findings** — most relevant guidance, why it matters (plain English, not legal jargon), what changed recently, and practical governance controls — each with inline excerpts and clickable citations
- **Evidence Explorer** — click any citation (or a whole finding's "View N sources") to see the full excerpt, publish date, trust tier, and a direct link back to the source
- **Honest freshness and evidence-gap reporting** — no fabricated "indexed N hours ago" claims; dates come straight from Exa, and the model is required to flag what it *couldn't* find rather than paper over gaps

## Tech stack

- **Next.js 16** (App Router, React Server Components, Turbopack)
- **TypeScript**, **Tailwind v4**, **shadcn/ui** (Base UI primitives)
- **Exa API** — search, domain filtering, inline contents/highlights
- **Anthropic (Claude Sonnet 5)** — structured synthesis via tool-use, `strict: true` schema enforcement plus per-field Zod fallbacks so a single malformed field degrades gracefully instead of failing the whole request
- **Zod** for schema validation on both the Claude tool call and the API route input
- Custom NDJSON streaming (no SSE, no extra dependency) so the research page shows live progress as each search/rank/synthesis stage completes

## Project structure

```
app/
  page.tsx               landing page
  research/page.tsx      research flow
  api/research/route.ts  streaming POST endpoint
components/
  landing/                marketing page sections
  research/               form, live progress, results, evidence drawer/explorer
lib/
  exa/                    Exa client, domain allowlist, search + relevance filtering
  claude/                 Anthropic client, structured synthesis + citation guardrail
  research/               shared types, pipeline orchestrator
  stream/                 NDJSON streaming helper
```

## Running it locally

```bash
npm install
```

Create `.env.local` in the project root:

```
EXA_API_KEY=your_exa_key
ANTHROPIC_API_KEY=your_anthropic_key
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). A single research request takes roughly 30–45 seconds end-to-end (three parallel Exa searches plus one Claude synthesis call).

## Notes for reviewers

- Every domain search is scoped to the trusted allowlist in `lib/exa/domains.ts` — extending coverage is a one-line change.
- The landing page's "real captured example" is a genuine, unedited output from this app's own pipeline (`lib/landing/example-run.ts`), not hand-written copy.
- This is a research aid, not legal advice, and isn't affiliated with any regulator — every finding is meant to be verified against its cited primary source before anyone relies on it.
