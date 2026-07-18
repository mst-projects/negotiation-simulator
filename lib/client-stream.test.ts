import { describe, expect, it, vi } from "vitest";

import {
  consumeSimulationResponse,
  SimulationRequestError,
} from "@/lib/client-stream";
import type { SimulationResult } from "@/lib/schemas";

const result: SimulationResult = {
  context: {
    caseBrief: "Deposit dispute",
    knownFacts: ["Deposit was paid"],
    disputedFacts: ["Damage amount"],
    documentTerms: [],
    assumptions: ["Manager can reconsider"],
    userLabel: "Jordan",
    counterpartyLabel: "Northstar",
  },
  goal: { originalText: "Recover most of the deposit", criteria: ["Recover funds"] },
  messages: Array.from({ length: 6 }, (_, index) => ({
    id: `turn-${index + 1}`,
    turn: index + 1,
    side: index % 2 === 0 ? ("user" as const) : ("counterparty" as const),
    speakerLabel: index % 2 === 0 ? "Jordan" : "Northstar",
    content: `Message ${index + 1}`,
    editable: index % 2 === 0,
  })),
  outcome: {
    projectedOutcome: "The parties exchange records.",
    keyAssumption: "The manager responds.",
    goalFit: "partial",
    goalFitReason: "No payment commitment yet.",
    whatChanged: null,
  },
  meta: { model: "gpt-5.6", candidatesTested: 3 },
};

describe("NDJSON response consumption", () => {
  it("reports real stages and returns the result", async () => {
    const stages = vi.fn();
    const body = [
      JSON.stringify({ type: "progress", stage: "understand" }),
      JSON.stringify({ type: "progress", stage: "draft" }),
      JSON.stringify({ type: "result", data: result }),
      "",
    ].join("\n");

    const parsed = await consumeSimulationResponse(
      new Response(body, { status: 200 }),
      stages,
    );

    expect(stages).toHaveBeenNthCalledWith(1, "understand");
    expect(stages).toHaveBeenNthCalledWith(2, "draft");
    expect(parsed.messages).toHaveLength(6);
  });

  it("surfaces a streamed error", async () => {
    const body = `${JSON.stringify({
      type: "error",
      code: "configuration_error",
      message: "Missing key",
    })}\n`;

    await expect(
      consumeSimulationResponse(new Response(body, { status: 200 }), vi.fn()),
    ).rejects.toEqual(
      expect.objectContaining<Partial<SimulationRequestError>>({
        code: "configuration_error",
        message: "Missing key",
      }),
    );
  });
});
