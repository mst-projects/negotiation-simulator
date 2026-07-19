import { afterEach, describe, expect, it, vi } from "vitest";

const cookieMocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({ get: cookieMocks.get })),
}));

import {
  accessRequiredResponse,
  currentDemoAccessToken,
  deriveDemoAccessToken,
  hasDemoAccess,
  isDemoAccessEnabled,
  verifyDemoAccessCode,
} from "@/lib/access-control";

const originalCode = process.env.DEMO_ACCESS_CODE;

afterEach(() => {
  if (originalCode === undefined) delete process.env.DEMO_ACCESS_CODE;
  else process.env.DEMO_ACCESS_CODE = originalCode;
  cookieMocks.get.mockReset();
});

describe("judge demo access", () => {
  it("stays disabled when no access code is configured", async () => {
    delete process.env.DEMO_ACCESS_CODE;

    expect(isDemoAccessEnabled()).toBe(false);
    expect(verifyDemoAccessCode("anything")).toBe(true);
    await expect(hasDemoAccess()).resolves.toBe(true);
    expect(cookieMocks.get).not.toHaveBeenCalled();
  });

  it("derives a fixed token without exposing the code", () => {
    const token = deriveDemoAccessToken("review-code-example");

    expect(token).toMatch(/^[a-f0-9]{64}$/);
    expect(token).not.toContain("review-code-example");
    expect(token).toBe(deriveDemoAccessToken("review-code-example"));
  });

  it("accepts only the configured shared code", () => {
    process.env.DEMO_ACCESS_CODE = "correct-review-code";

    expect(isDemoAccessEnabled()).toBe(true);
    expect(verifyDemoAccessCode(" correct-review-code ")).toBe(true);
    expect(verifyDemoAccessCode("incorrect-review-code")).toBe(false);
  });

  it("requires the derived HttpOnly cookie token", async () => {
    process.env.DEMO_ACCESS_CODE = "correct-review-code";
    cookieMocks.get.mockReturnValueOnce(undefined);
    await expect(hasDemoAccess()).resolves.toBe(false);

    cookieMocks.get.mockReturnValueOnce({ value: currentDemoAccessToken() });
    await expect(hasDemoAccess()).resolves.toBe(true);
  });

  it("returns a generic non-cacheable unauthorized response", async () => {
    const response = accessRequiredResponse();

    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("no-store");
    await expect(response.json()).resolves.toMatchObject({
      code: "access_required",
    });
  });
});
