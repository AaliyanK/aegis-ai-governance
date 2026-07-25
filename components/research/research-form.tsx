"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AGENT_TYPES,
  INSTITUTION_TYPES,
  JURISDICTIONS,
  type AgentType,
  type InstitutionType,
  type Jurisdiction,
  type ResearchRequest,
} from "@/lib/research/types";
import { ArrowRightIcon, Loader2Icon } from "lucide-react";

export function ResearchForm({
  onSubmit,
  isRunning,
  defaults,
}: {
  onSubmit: (request: ResearchRequest) => void;
  isRunning: boolean;
  defaults?: Partial<ResearchRequest>;
}) {
  // Base UI's Select treats `undefined` as "uncontrolled" and warns if the
  // value later becomes defined, so unset state is modeled as "" instead.
  const [institutionType, setInstitutionType] = useState<InstitutionType | "">(
    defaults?.institutionType ?? ""
  );
  const [agentType, setAgentType] = useState<AgentType | "">(defaults?.agentType ?? "");
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction | "">(
    defaults?.jurisdiction ?? "United States"
  );
  const [additionalContext, setAdditionalContext] = useState(defaults?.additionalContext ?? "");

  const canSubmit = institutionType && agentType && jurisdiction && !isRunning;

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!institutionType || !agentType || !jurisdiction) return;
        onSubmit({
          institutionType,
          agentType,
          jurisdiction,
          additionalContext: additionalContext.trim() || undefined,
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="institution-type">Institution type</Label>
          <Select
            value={institutionType}
            onValueChange={(v) => setInstitutionType(v as InstitutionType)}
          >
            <SelectTrigger id="institution-type" className="w-full">
              <SelectValue placeholder="Select institution type" />
            </SelectTrigger>
            <SelectContent>
              {INSTITUTION_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="agent-type">Agent type</Label>
          <Select value={agentType} onValueChange={(v) => setAgentType(v as AgentType)}>
            <SelectTrigger id="agent-type" className="w-full">
              <SelectValue placeholder="Select agent type" />
            </SelectTrigger>
            <SelectContent>
              {AGENT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="jurisdiction">Jurisdiction</Label>
          <Select
            value={jurisdiction}
            onValueChange={(v) => setJurisdiction(v as Jurisdiction)}
          >
            <SelectTrigger id="jurisdiction" className="w-full">
              <SelectValue placeholder="Select jurisdiction" />
            </SelectTrigger>
            <SelectContent>
              {JURISDICTIONS.map((j) => (
                <SelectItem key={j} value={j}>
                  {j}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="additional-context">
          Additional context <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Textarea
          id="additional-context"
          placeholder="e.g. the assistant will summarize call transcripts and surface policy answers to advisors — no customer PII leaves our environment"
          value={additionalContext}
          onChange={(e) => setAdditionalContext(e.target.value)}
          maxLength={500}
          rows={2}
        />
      </div>

      <div>
        <Button type="submit" disabled={!canSubmit} size="lg" className="gap-2">
          {isRunning ? (
            <>
              <Loader2Icon className="size-4 animate-spin" />
              Researching...
            </>
          ) : (
            <>
              Run research
              <ArrowRightIcon className="size-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
