import { NextResponse } from "next/server";

import {
  currentDemoAccessToken,
  DEMO_ACCESS_COOKIE,
  isDemoAccessEnabled,
  verifyDemoAccessCode,
} from "@/lib/access-control";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code : "";

  if (code.length > 256 || !verifyDemoAccessCode(code)) {
    return NextResponse.json(
      { code: "invalid_access", message: "That access code is not valid." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  const token = currentDemoAccessToken();

  if (isDemoAccessEnabled() && token) {
    response.cookies.set({
      name: DEMO_ACCESS_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 14,
      path: "/",
    });
  }

  return response;
}
