import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AccessGate } from "@/components/access-gate";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("AccessGate", () => {
  it("keeps submission disabled until a code is entered", () => {
    render(<AccessGate />);

    expect(screen.getByRole("button", { name: "Open the demo" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Access code"), {
      target: { value: "review-code" },
    });
    expect(screen.getByRole("button", { name: "Open the demo" })).toBeEnabled();
  });

  it("shows the generic server error for an invalid code", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json(
          { code: "invalid_access", message: "That access code is not valid." },
          { status: 401 },
        ),
      ),
    );
    render(<AccessGate />);

    fireEvent.change(screen.getByLabelText("Access code"), {
      target: { value: "wrong-code" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Open the demo" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "That access code is not valid.",
    );
  });
});
