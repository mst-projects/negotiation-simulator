import { accessRequiredResponse, hasDemoAccess } from "@/lib/access-control";
import { runGoalReframe } from "@/lib/pipeline";
import { ReframeGoalRequestSchema } from "@/lib/schemas";
import { errorResponse, streamPipeline } from "@/lib/stream";

export const runtime = "nodejs";
export const maxDuration = 180;

export async function POST(request: Request) {
  if (!(await hasDemoAccess())) return accessRequiredResponse();

  const parsed = ReframeGoalRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return errorResponse("invalid_request", "The desired outcome could not be read.");
  }

  return streamPipeline((emit) =>
    runGoalReframe(
      parsed.data,
      (stage) => emit({ type: "progress", stage }),
      request.signal,
    ),
  );
}
