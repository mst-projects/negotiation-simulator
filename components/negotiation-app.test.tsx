import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NegotiationApp } from "@/components/negotiation-app";
import type { SimulationResult } from "@/lib/schemas";

function sampleResult(): SimulationResult {
  return {
    context: {
      caseBrief: "A fictional security-deposit dispute.",
      knownFacts: ["The deposit was $2,400."],
      disputedFacts: ["The repair charges are disputed."],
      documentTerms: ["Deductions should be itemized."],
      assumptions: ["The manager can reconsider."],
      userLabel: "Jordan Lee",
      counterpartyLabel: "Northstar Property Management",
    },
    goal: {
      originalText: "Recover at least $1,800 within two weeks.",
      criteria: ["Recover at least $1,800", "Resolve within two weeks"],
    },
    messages: Array.from({ length: 6 }, (_, index) => ({
      id: `turn-${index + 1}`,
      turn: index + 1,
      side: index % 2 === 0 ? ("user" as const) : ("counterparty" as const),
      speakerLabel:
        index % 2 === 0 ? "Jordan Lee" : "Northstar Property Management",
      content: `Negotiation message ${index + 1}`,
      editable: index % 2 === 0,
    })),
    outcome: {
      projectedOutcome: "The manager agrees to review the supporting records.",
      keyAssumption: "The manager has discretion to revise the charges.",
      goalFit: "partial",
      goalFitReason: "A payment amount has not yet been agreed.",
      whatChanged: null,
    },
    meta: { model: "gpt-5.6", candidatesTested: 3 },
  };
}

function ndjsonResult(result: SimulationResult) {
  return new Response(
    [
      JSON.stringify({ type: "progress", stage: "understand" }),
      JSON.stringify({ type: "progress", stage: "draft" }),
      JSON.stringify({ type: "progress", stage: "simulate" }),
      JSON.stringify({ type: "progress", stage: "compare" }),
      JSON.stringify({ type: "result", data: result }),
      "",
    ].join("\n"),
    { status: 200 },
  );
}

describe("NegotiationApp", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("keeps the first screen focused on two required inputs", () => {
    render(<NegotiationApp />);

    expect(screen.getByLabelText("What is happening?")).toBeInTheDocument();
    expect(screen.getByLabelText("What outcome do you want?")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Simulate the negotiation" }),
    ).toBeDisabled();
  });

  it("loads the fictional rental dispute and its sample lease", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(new Blob(["fictional lease"], { type: "application/pdf" }), {
          status: 200,
        }),
      ),
    );
    render(<NegotiationApp />);

    fireEvent.click(screen.getByRole("button", { name: "Load sample rental dispute" }));

    await waitFor(() => {
      expect(screen.getByDisplayValue(/I am Jordan Lee/)).toBeInTheDocument();
      expect(screen.getByText("sample-residential-lease.pdf")).toBeInTheDocument();
    });
    expect(
      screen.getByRole("button", { name: "Simulate the negotiation" }),
    ).toBeEnabled();
  });

  it("shows one six-message path with only user turns editable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(ndjsonResult(sampleResult())));
    render(<NegotiationApp />);

    fireEvent.change(screen.getByLabelText("What is happening?"), {
      target: { value: "A detailed fictional security-deposit dispute for testing." },
    });
    fireEvent.change(screen.getByLabelText("What outcome do you want?"), {
      target: { value: "Recover at least $1,800 within two weeks." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Simulate the negotiation" }));

    expect(await screen.findByText("Negotiation path")).toBeInTheDocument();
    expect(screen.getAllByLabelText(/Edit Your reply/)).toHaveLength(3);
    expect(screen.getAllByRole("button", { name: "Copy response" })).toHaveLength(1);
    expect(screen.getByText("Projected outcome")).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });
});
