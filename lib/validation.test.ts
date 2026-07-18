import { describe, expect, it } from "vitest";

import { MAX_FILE_BYTES } from "@/lib/constants";
import {
  InputError,
  assertPath,
  parseInitialFormData,
  validateAttachment,
} from "@/lib/validation";

describe("initial input validation", () => {
  it("accepts valid text and a PDF attachment", () => {
    const form = new FormData();
    form.set("situation", "A sufficiently detailed dispute description.");
    form.set("goal", "Reach a practical settlement.");
    form.set(
      "attachment",
      new File(["pdf"], "lease.pdf", { type: "application/pdf" }),
    );

    const parsed = parseInitialFormData(form);
    expect(parsed.situation).toContain("detailed dispute");
    expect(parsed.attachment?.name).toBe("lease.pdf");
  });

  it("rejects unsupported and oversized files", () => {
    expect(() =>
      validateAttachment(new File(["data"], "image.png", { type: "image/png" })),
    ).toThrow(InputError);

    const oversized = new File([new Uint8Array(MAX_FILE_BYTES + 1)], "lease.pdf", {
      type: "application/pdf",
    });
    expect(() => validateAttachment(oversized)).toThrow("4 MB or less");
  });
});

describe("path validation", () => {
  it("accepts exactly six alternating turns", () => {
    const path = Array.from({ length: 6 }, (_, index) => ({
      turn: index + 1,
      side: index % 2 === 0 ? ("user" as const) : ("counterparty" as const),
      content: `Message ${index + 1}`,
    }));
    expect(() => assertPath(path)).not.toThrow();
  });

  it("rejects a non-alternating path", () => {
    const path = Array.from({ length: 6 }, (_, index) => ({
      turn: index + 1,
      side: "user" as const,
      content: `Message ${index + 1}`,
    }));
    expect(() => assertPath(path)).toThrow("invalid negotiation sequence");
  });
});
