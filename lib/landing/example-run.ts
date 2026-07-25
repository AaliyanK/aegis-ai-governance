import type { TrustTier } from "@/lib/research/types";

export interface ExampleRun {
  institutionType: string;
  agentType: string;
  jurisdiction: string;
  totalRetrieved: number;
  totalUsed: number;
  domainsWithResults: string[];
  topGuidance: {
    title: string;
    summary: string;
    sourceName: string;
    domain: string;
    trustTier: TrustTier;
    excerpt: string;
  };
  topControl: {
    title: string;
    description: string;
    category: string;
  };
}

/**
 * A real, captured output from this app's own pipeline — not hand-written
 * copy. Baked statically so the landing page loads instantly and doesn't
 * spend API calls on every pageview. Captured via a live POST to
 * /api/research against the running dev server; see Phase 2 verification.
 */
export const EXAMPLE_RUN: ExampleRun = {
  institutionType: "Broker-Dealer",
  agentType: "Compliance Copilot",
  jurisdiction: "United States",
  totalRetrieved: 21,
  totalUsed: 16,
  domainsWithResults: ["sec.gov", "finra.org"],
  topGuidance: {
    title: "FINRA Regulatory Notice 24-09 — Gen AI Governance Expectations",
    summary:
      "FINRA rules are technology-neutral and apply fully to Gen AI/LLM use, whether built in-house or via third-party tools. Firms must maintain proper governance covering model risk management, data privacy/integrity, and reliability/accuracy of AI outputs, and supervisory systems (Rule 3110) must be reasonably designed and tailored to how the firm actually uses the technology.",
    sourceName: "FINRA",
    domain: "finra.org",
    trustTier: "primary_regulator",
    excerpt:
      "FINRA's rules — which are intended to be technology neutral — and the securities laws more generally, continue to apply when member firms use Gen AI or similar technologies, just as they apply when member firms use any other technology or tool.",
  },
  topControl: {
    title: "Pre-deployment compliance review and approval gate",
    description:
      "Before testing or launching the Compliance Copilot, run a formal review/approval process confirming it meets FINRA rules, including model risk management, data privacy, and reliability checks.",
    category: "Human Review",
  },
};
