import type { SimulationResult, StreamEvent } from "@/lib/schemas";

const encoder = new TextEncoder();

function encodeEvent(event: StreamEvent) {
  return encoder.encode(`${JSON.stringify(event)}\n`);
}

function publicError(error: unknown): Extract<StreamEvent, { type: "error" }> {
  if (error instanceof Error && error.message.includes("OPENAI_API_KEY")) {
    return {
      type: "error",
      code: "configuration_error",
      message: "The simulator is not configured yet. Add OPENAI_API_KEY and try again.",
    };
  }

  if (error instanceof Error && error.name === "AbortError") {
    return {
      type: "error",
      code: "request_cancelled",
      message: "The simulation was cancelled.",
    };
  }

  return {
    type: "error",
    code: "simulation_failed",
    message:
      "The simulation could not be completed. Your inputs are still here. Please try again.",
  };
}

export function streamPipeline(
  run: (emit: (event: StreamEvent) => void) => Promise<SimulationResult>,
) {
  let open = true;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const emit = (event: StreamEvent) => {
        if (!open) return;
        try {
          controller.enqueue(encodeEvent(event));
        } catch {
          open = false;
        }
      };

      void run(emit)
        .then((data) => emit({ type: "result", data }))
        .catch((error: unknown) => emit(publicError(error)))
        .finally(() => {
          if (open) {
            open = false;
            try {
              controller.close();
            } catch {
              // The browser may have closed the stream after starting the request.
            }
          }
        });
    },
    cancel() {
      open = false;
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function errorResponse(code: string, message: string, status = 400) {
  return Response.json({ type: "error", code, message }, { status });
}
