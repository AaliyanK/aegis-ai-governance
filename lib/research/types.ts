/**
 * Core domain types shared between the orchestrator, API route, streaming
 * client, and UI. Kept fully JSON-serializable so a future save/export pass
 * can persist a ResearchResult without any transformation.
 */

export const INSTITUTION_TYPES = [
  "Investment Adviser",
  "Broker-Dealer",
  "Regional Bank",
  "National Bank",
  "Credit Union",
  "Insurance Company",
  "Asset Manager",
] as const;
export type InstitutionType = (typeof INSTITUTION_TYPES)[number];

export const AGENT_TYPES = [
  "Internal Knowledge Assistant",
  "Policy Search Assistant",
  "Compliance Copilot",
  "Employee Chatbot",
  "Customer Service Assistant",
  "Document Summarization Agent",
  "Code Assistant",
  "Risk Analysis Assistant",
  "Vendor AI Tool",
] as const;
export type AgentType = (typeof AGENT_TYPES)[number];

export const JURISDICTIONS = [
  "United States",
  "Canada",
  "Global",
  "California",
  "New York",
] as const;
export type Jurisdiction = (typeof JURISDICTIONS)[number];

export interface ResearchRequest {
  institutionType: InstitutionType;
  agentType: AgentType;
  jurisdiction: Jurisdiction;
  additionalContext?: string;
}

export type TrustTier = "primary_regulator" | "federal_guidance" | "international";

/** A single retrieved, deduplicated source. The unit of truth for every citation in the UI. */
export interface EvidenceItem {
  id: string;
  title: string;
  url: string;
  domain: string;
  sourceName: string;
  trustTier: TrustTier;
  publishedDate: string | null;
  highlights: string[];
  summary: string | null;
  relevance: number | null;
  bucket: "guidance" | "recent" | "enforcement";
}

export interface GuidanceFinding {
  title: string;
  summary: string;
  citationIds: string[];
}

export interface ChangeFinding {
  text: string;
  citationIds: string[];
  isRecent: boolean;
}

export const CONTROL_CATEGORIES = [
  "Human Review",
  "Audit Logging",
  "Citation Requirements",
  "Prompt Restrictions",
  "Data Classification",
  "Access Controls",
  "Hallucination Testing",
  "Output Monitoring",
  "Version Control",
  "Review Cadence",
  "Other",
] as const;
export type ControlCategory = (typeof CONTROL_CATEGORIES)[number];

export interface ControlRecommendation {
  title: string;
  description: string;
  category: ControlCategory;
  citationIds: string[];
}

export interface RetrievalQuery {
  bucket: "guidance" | "recent" | "enforcement";
  label: string;
  query: string;
}

/** Real retrieval mechanics — the literal queries sent, which trusted domains actually returned results, and honest retrieved/used/filtered counts. Powers the Search Transparency panel. */
export interface RetrievalSummary {
  queries: RetrievalQuery[];
  domainsSearched: string[];
  domainsWithResults: string[];
  totalRetrieved: number;
  totalUsed: number;
  totalFiltered: number;
}

export interface ResearchResult {
  request: ResearchRequest;
  generatedAt: string;
  evidence: EvidenceItem[];
  retrieval: RetrievalSummary;
  relevantGuidance: GuidanceFinding[];
  whyItMatters: { text: string; citationIds: string[] };
  whatChanged: ChangeFinding[];
  controls: ControlRecommendation[];
  evidenceGaps: string[];
}

export type ProgressEvent =
  | { type: "status"; step: string; message: string; done: false }
  | {
      type: "status";
      step: string;
      message: string;
      done: true;
      resultCount?: number;
    }
  | { type: "warning"; step: string; message: string }
  | { type: "result"; result: ResearchResult }
  | { type: "error"; message: string };
