import { beforeEach, describe, expect, it, vi } from "vitest";

import { parseModelResponse } from "@/lib/openai-client";
import { runInitialPipeline } from "@/lib/pipeline";

vi.mock("@/lib/openai-client", () => ({
  attachmentInput: vi.fn(),
  parseModelResponse: vi.fn(),
}));

const parseMock = vi.mocked(parseModelResponse);

const context = {
  caseBrief: "A tenant disputes deposit deductions.",
  knownFacts: ["The deposit was $2,400."],
  disputedFacts: ["The need for repainting is disputed."],
  documentTerms: ["Deductions should be itemized."],
  assumptions: ["The manager can review records."],
  userLabel: "Jordan Lee",
  counterpartyLabel: "Northstar Property Management",
};

function path(candidate: string, suffix: string) {
  return {
    messages: Array.from({ length: 6 }, (_, index) => ({
      turn: index + 1,
      side: index % 2 === 0 ? ("user" as const) : ("counterparty" as const),
      content: index === 0 ? candidate : `${suffix} message ${index + 1}`,
    })),
    neutralOutcome: `${suffix} neutral outcome`,
    mainAssumption: "The manager replies.",
    negotiationRisk: "The manager may refuse.",
  };
}

describe("initial negotiation pipeline", () => {
  beforeEach(() => {
    parseMock.mockReset();
  });

  it("keeps the desired goal out of all future-simulation requests", async () => {
    const candidates = [
      { strategyLabel: "Evidence first", strategyRationale: "Request records", response: "Please provide the invoices." },
      { strategyLabel: "Direct proposal", strategyRationale: "Offer closure", response: "Please return $1,800." },
      { strategyLabel: "Firm review", strategyRationale: "Challenge charges", response: "Please reconsider each deduction." },
    ];

    parseMock
      .mockResolvedValueOnce({ context, goalCriteria: ["Recover at least $1,800"] } as never)
      .mockResolvedValueOnce({ candidates } as never)
      .mockResolvedValueOnce(path(candidates[0].response, "A") as never)
      .mockResolvedValueOnce(path(candidates[1].response, "B") as never)
      .mockResolvedValueOnce(path(candidates[2].response, "C") as never)
      .mockResolvedValueOnce({
        selectedCandidateIndex: 1,
        projectedOutcome: "The manager offers a larger partial refund.",
        keyAssumption: "The manager has authority to revise deductions.",
        goalFit: "partial",
        goalFitReason: "The amount remains below the target.",
      } as never);

    const onProgress = vi.fn();
    const result = await runInitialPipeline({
      situation: "A detailed fictional deposit dispute supplied for testing.",
      goal: "Recover at least $1,800 without formal proceedings.",
      onProgress,
    });

    expect(parseMock).toHaveBeenCalledTimes(6);
    for (const callIndex of [2, 3, 4]) {
      const call = parseMock.mock.calls[callIndex]?.[0];
      expect(call?.instructions).toContain("blind to the user's desired outcome");
      expect(JSON.stringify(call?.input)).not.toContain(
        "Recover at least $1,800 without formal proceedings",
      );
    }
    expect(result.messages).toHaveLength(6);
    expect(result.messages[0]?.content).toBe(candidates[1].response);
    expect(onProgress.mock.calls.flat()).toEqual([
      "understand",
      "draft",
      "simulate",
      "compare",
    ]);
  });
});
