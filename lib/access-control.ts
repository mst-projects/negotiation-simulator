import { createHash, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

export const DEMO_ACCESS_COOKIE = "negotiation_demo_access";
const TOKEN_NAMESPACE = "negotiation-simulator:judge-access:v1:";

function configuredCode() {
  const code = process.env.DEMO_ACCESS_CODE?.trim();
  return code || undefined;
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left, "utf8");
  const rightBuffer = Buffer.from(right, "utf8");
  if (leftBuffer.length !== rightBuffer.length) return false;
  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function isDemoAccessEnabled() {
  return Boolean(configuredCode());
}

export function deriveDemoAccessToken(code: string) {
  return createHash("sha256")
    .update(`${TOKEN_NAMESPACE}${code}`)
    .digest("hex");
}

export function verifyDemoAccessCode(candidate: string) {
  const expected = configuredCode();
  if (!expected) return true;
  return safeEqual(
    deriveDemoAccessToken(candidate.trim()),
    deriveDemoAccessToken(expected),
  );
}

export function currentDemoAccessToken() {
  const code = configuredCode();
  return code ? deriveDemoAccessToken(code) : undefined;
}

export async function hasDemoAccess() {
  const expected = currentDemoAccessToken();
  if (!expected) return true;
  const actual = (await cookies()).get(DEMO_ACCESS_COOKIE)?.value ?? "";
  return safeEqual(actual, expected);
}

export function accessRequiredResponse() {
  return Response.json(
    {
      code: "access_required",
      message: "Review access has expired. Reload the page and enter the access code.",
    },
    {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
