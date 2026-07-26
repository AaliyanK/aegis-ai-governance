import "server-only";
import { z } from "zod";
import type Anthropic from "@anthropic-ai/sdk";
import { getAnthropicClient, SYNTHESIS_MODEL } from "./client";
import { CONTROL_CATEGORIES } from "@/lib/research/types";
import type {
  ChangeFinding,
  ControlRecommendation,
  EvidenceItem,
  GuidanceFinding,
  ResearchRequest,
} from "@/lib/research/types";

/**
 * Every top-level field below ends in `.catch(...)`. Claude occasionally
 * drifts from the declared shape on one field (a bare string instead of an
 * object, a missing array) even with `strict: true` set on the tool — that's
 * observed in production, not hypothetical. Without a fallback, one bad
 * field fails the entire parse and the user gets nothing after we've
 * already spent real Exa + Claude cost on their request. `.catch()` lets a
 * single malformed field degrade to an empty/neutral default while every
 * other field still renders normally.
 */
const findingsSchema = z.object({
  relevantGuidance: z
    .array(
      z.object({
        title: z.string().describe("Short title naming the guidance/document"),
        summary: z
          .string()
          .describe("2-4 sentence plain-English summary of what it says and why it's relevant"),
        citationIds: z
          .array(z.string())
          .describe("Evidence ids (e.g. 'ev-3') from the provided source list that support this summary"),
      })
    )
    .describe("The 2-6 most relevant pieces of guidance, most important first")
    .catch([]),
  // Preprocessed because Claude occasionally collapses this to a bare string
  // instead of the object shape despite the schema — normalize rather than
  // drop it outright, since a bare string still has usable content.
  whyItMatters: z
    .preprocess(
      (val) => (typeof val === "string" ? { text: val, citationIds: [] } : val),
      z.object({
        text: z
          .string()
          .describe(
            "3-6 sentence plain-English explanation of the practical implications for this specific institution/agent — no legal jargon"
          ),
        citationIds: z.array(z.string()),
      })
    )
    .catch({ text: "", citationIds: [] }),
  whatChanged: z
    .array(
      z.object({
        text: z.string().describe("One recent, meaningful update — what changed and when"),
        citationIds: z.array(z.string()),
        isRecent: z
          .boolean()
          .describe("True only if this reflects a genuinely new or updated document, not background context"),
      })
    )
    .describe("Only meaningful recent updates; omit if nothing recent was found")
    .catch([]),
  controls: z
    .array(
      z.object({
        title: z.string().describe("Short, actionable control name"),
        description: z
          .string()
          .describe("1-3 sentences: what to implement and why, tied to the cited guidance"),
        category: z.enum(CONTROL_CATEGORIES),
        citationIds: z.array(z.string()),
      })
    )
    .describe("3-8 practical governance controls to consider before launch")
    .catch([]),
  evidenceGaps: z
    .array(z.string())
    .describe(
      "Explicit, honest notes on what relevant evidence was NOT found (e.g. 'No state-specific guidance located for California'). Empty array if coverage was solid."
    )
    .catch([]),
});

type Findings = z.infer<typeof findingsSchema>;

const TOOL_NAME = "emit_governance_findings";

function buildSystemPrompt(): string {
  return `You are a compliance research analyst producing evidence-backed findings for a Financial Services governance team who is deciding whether to approve an internal AI assistant.

Rules you must follow exactly:
1. Use ONLY the sources provided in the user message. Never introduce facts, guidance, or claims from outside knowledge, even if you believe them to be true.
2. Every item you produce must cite at least one source id from the provided list via citationIds. If you cannot support a claim with a provided source, do not make the claim.
3. Write in plain English for a compliance/risk audience — no unexplained legal jargon, no filler, no hedging padded with caveats.
4. Be concrete and practical, especially for "controls": name specific, actionable governance controls (e.g. human review gates, audit logging, citation requirements, prompt restrictions, data classification, access controls, hallucination testing, output monitoring, version control, review cadence) — only when the cited evidence actually supports that control being relevant.
5. If the provided sources are thin or don't clearly address something a reader would expect, say so plainly in evidenceGaps rather than inventing coverage.
6. Do not repeat the same source's content across many findings unless each use adds a distinct point.`;
}

function buildUserPrompt(request: ResearchRequest, evidence: EvidenceItem[]): string {
  const sourceList = evidence
    .map((e) => {
      const parts = [
        `[${e.id}] "${e.title}" — ${e.sourceName} (${e.domain})`,
        e.publishedDate ? `published ${e.publishedDate}` : "published date unknown",
      ];
      const excerpt = e.summary ?? e.highlights.join(" / ");
      return `${parts.join(", ")}\n${excerpt ? `Excerpt: ${excerpt}` : "(no excerpt available)"}`;
    })
    .join("\n\n");

  return `Institution type: ${request.institutionType}
AI agent type: ${request.agentType}
Jurisdiction: ${request.jurisdiction}
${request.additionalContext ? `Additional context from the requester: ${request.additionalContext}\n` : ""}
Below are the sources retrieved for this request. Use only these.

${sourceList}

Call the ${TOOL_NAME} tool with your findings.`;
}

/**
 * Synthesizes the narrative findings from an evidence pool that Exa already
 * retrieved. Claude never sees anything Exa didn't return, and every
 * citation id it emits is validated against the evidence pool afterward —
 * any id that doesn't correspond to a real source is dropped, and any
 * finding left with zero valid citations is dropped entirely.
 */
export async function synthesizeFindings(
  request: ResearchRequest,
  evidence: EvidenceItem[]
): Promise<{
  relevantGuidance: GuidanceFinding[];
  whyItMatters: { text: string; citationIds: string[] };
  whatChanged: ChangeFinding[];
  controls: ControlRecommendation[];
  evidenceGaps: string[];
}> {
  const anthropic = getAnthropicClient();
  const validIds = new Set(evidence.map((e) => e.id));

  const message = await anthropic.messages.create({
    model: SYNTHESIS_MODEL,
    max_tokens: 4096,
    system: buildSystemPrompt(),
    tools: [
      {
        name: TOOL_NAME,
        description: "Emit structured, cited governance research findings.",
        input_schema: z.toJSONSchema(findingsSchema) as Anthropic.Tool["input_schema"],
        // Guarantees Anthropic-side schema validation on the tool input so
        // shape drift (e.g. an object collapsing to a bare string) can't
        // reach our own parsing at all.
        strict: true,
      },
    ],
    tool_choice: { type: "tool", name: TOOL_NAME },
    messages: [{ role: "user", content: buildUserPrompt(request, evidence) }],
  });

  const toolUse = message.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
  );
  if (!toolUse) {
    throw new Error("Claude did not return structured findings");
  }

  const parsed = findingsSchema.parse(toolUse.input);
  return applyCitationGuardrail(parsed, validIds);
}

function keepValidCitations(ids: string[], validIds: Set<string>): string[] {
  return ids.filter((id) => validIds.has(id));
}

function applyCitationGuardrail(
  findings: Findings,
  validIds: Set<string>
): {
  relevantGuidance: GuidanceFinding[];
  whyItMatters: { text: string; citationIds: string[] };
  whatChanged: ChangeFinding[];
  controls: ControlRecommendation[];
  evidenceGaps: string[];
} {
  const relevantGuidance = findings.relevantGuidance
    .map((f) => ({ ...f, citationIds: keepValidCitations(f.citationIds, validIds) }))
    .filter((f) => f.citationIds.length > 0);

  const whatChanged = findings.whatChanged
    .map((f) => ({ ...f, citationIds: keepValidCitations(f.citationIds, validIds) }))
    .filter((f) => f.citationIds.length > 0);

  const controls = findings.controls
    .map((f) => ({ ...f, citationIds: keepValidCitations(f.citationIds, validIds) }))
    .filter((f) => f.citationIds.length > 0);

  const whyItMatters = {
    text: findings.whyItMatters.text,
    citationIds: keepValidCitations(findings.whyItMatters.citationIds, validIds),
  };

  return { relevantGuidance, whyItMatters, whatChanged, controls, evidenceGaps: findings.evidenceGaps };
}
