"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { EvidenceItem } from "@/lib/research/types";
import { EvidenceDrawer } from "./evidence-drawer";

interface EvidenceContextValue {
  evidenceById: Map<string, EvidenceItem>;
  /** Opens the drawer showing a single source. */
  openEvidence: (id: string) => void;
  /** Opens the drawer showing every source behind a finding, stacked. */
  openEvidenceGroup: (ids: string[]) => void;
}

const EvidenceContext = createContext<EvidenceContextValue | null>(null);

export function useEvidence(): EvidenceContextValue {
  const ctx = useContext(EvidenceContext);
  if (!ctx) throw new Error("useEvidence must be used within EvidenceProvider");
  return ctx;
}

/** Wraps the results view; owns which evidence item(s) are open so any
 * citation chip or "view sources" button anywhere in the tree can open the
 * same drawer instance, either as a single item or a stacked group. */
export function EvidenceProvider({
  evidence,
  children,
}: {
  evidence: EvidenceItem[];
  children: React.ReactNode;
}) {
  const [openIds, setOpenIds] = useState<string[] | null>(null);
  const evidenceById = useMemo(() => new Map(evidence.map((e) => [e.id, e])), [evidence]);

  const openItems = useMemo(
    () => (openIds ? openIds.map((id) => evidenceById.get(id)).filter((e): e is EvidenceItem => !!e) : []),
    [openIds, evidenceById]
  );

  return (
    <EvidenceContext.Provider
      value={{
        evidenceById,
        openEvidence: (id) => setOpenIds([id]),
        openEvidenceGroup: (ids) => setOpenIds(ids),
      }}
    >
      {children}
      <EvidenceDrawer items={openItems} onOpenChange={(open) => !open && setOpenIds(null)} />
    </EvidenceContext.Provider>
  );
}
