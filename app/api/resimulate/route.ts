import { accessRequiredResponse, hasDemoAccess } from "@/lib/access-control";
import { runResimulation } from "@/lib/pipeline";
import { ResimulateRequestSchema } from "@/lib/schemas";
import { errorResponse, streamPipeline } from "@/lib/stream";

export const runtime = "nodejs";
export const maxDuration = 180;

export async function POST(request: Request) {
  if (!(await hasDemoAccess())) return accessRequiredResponse();

  const parsed = ResimulateRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return errorResponse("invalid_request", "The edited message could not be read.");
  }

  return streamPipeline((emit) =>
    runResimulation(
      parsed.data,
      (stage) => emit({ type: "progress", stage }),
      request.signal,
    ),
  );
}
