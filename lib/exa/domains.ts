import type { TrustTier } from "@/lib/research/types";

export interface TrustedDomain {
  domain: string;
  name: string;
  tier: TrustTier;
  description: string;
}

/**
 * The entire trust story of the product lives here: every search is scoped
 * to exactly these hosts, and every badge/tier shown in the UI reads from
 * this table. Extending coverage (e.g. adding fdic.gov) is a one-line change.
 */
export const TRUSTED_DOMAINS: TrustedDomain[] = [
  {
    domain: "sec.gov",
    name: "SEC",
    tier: "primary_regulator",
    description: "U.S. Securities and Exchange Commission",
  },
  {
    domain: "finra.org",
    name: "FINRA",
    tier: "primary_regulator",
    description: "Financial Industry Regulatory Authority",
  },
  {
    domain: "occ.gov",
    name: "OCC",
    tier: "primary_regulator",
    description: "Office of the Comptroller of the Currency",
  },
  {
    domain: "federalreserve.gov",
    name: "Federal Reserve",
    tier: "primary_regulator",
    description: "Board of Governors of the Federal Reserve System",
  },
  {
    domain: "consumerfinance.gov",
    name: "CFPB",
    tier: "primary_regulator",
    description: "Consumer Financial Protection Bureau",
  },
  {
    domain: "nist.gov",
    name: "NIST",
    tier: "federal_guidance",
    description: "National Institute of Standards and Technology",
  },
  {
    domain: "whitehouse.gov",
    name: "The White House",
    tier: "federal_guidance",
    description: "Executive Office of the President",
  },
  {
    domain: "bis.org",
    name: "BIS",
    tier: "international",
    description: "Bank for International Settlements",
  },
];

export const TRUSTED_DOMAIN_HOSTNAMES = TRUSTED_DOMAINS.map((d) => d.domain);

export function getDomainMeta(url: string): TrustedDomain | null {
  let hostname: string;
  try {
    hostname = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
  return (
    TRUSTED_DOMAINS.find(
      (d) => hostname === d.domain || hostname.endsWith(`.${d.domain}`)
    ) ?? null
  );
}

export const TIER_LABEL: Record<TrustTier, string> = {
  primary_regulator: "Primary Regulator",
  federal_guidance: "Federal Guidance",
  international: "International Standards Body",
};
