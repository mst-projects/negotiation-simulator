import { accessRequiredResponse, hasDemoAccess } from "@/lib/access-control";
import { runInitialPipeline } from "@/lib/pipeline";
import { errorResponse, streamPipeline } from "@/lib/stream";
import { InputError, parseInitialFormData } from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 180;

export async function POST(request: Request) {
  if (!(await hasDemoAccess())) return accessRequiredResponse();

  let input;
  try {
    input = parseInitialFormData(await request.formData());
  } catch (error) {
    if (error instanceof InputError) {
      return errorResponse(error.code, error.message);
    }
    return errorResponse("invalid_request", "The submitted case could not be read.");
  }

  return streamPipeline((emit) =>
    runInitialPipeline({
      ...input,
      signal: request.signal,
      onProgress: (stage) => emit({ type: "progress", stage }),
    }),
  );
}
