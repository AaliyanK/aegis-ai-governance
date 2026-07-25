import { z } from "zod";
import { createNdjsonStream } from "@/lib/stream/ndjson";
import { runResearchPipeline } from "@/lib/research/orchestrator";
import { INSTITUTION_TYPES, AGENT_TYPES, JURISDICTIONS } from "@/lib/research/types";
import type { ProgressEvent } from "@/lib/research/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const requestSchema = z.object({
  institutionType: z.enum(INSTITUTION_TYPES),
  agentType: z.enum(AGENT_TYPES),
  jurisdiction: z.enum(JURISDICTIONS),
  additionalContext: z.string().max(500).optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const writer = createNdjsonStream<ProgressEvent>();

  (async () => {
    try {
      for await (const event of runResearchPipeline(parsed.data)) {
        writer.send(event);
      }
    } catch (err) {
      writer.send({
        type: "error",
        message: err instanceof Error ? err.message : "Research pipeline failed unexpectedly",
      });
    } finally {
      writer.close();
    }
  })();

  return new Response(writer.stream, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      "x-content-type-options": "nosniff",
    },
  });
}
