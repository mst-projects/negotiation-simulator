import type { ProgressStage, SimulationResult, StreamEvent } from "@/lib/schemas";

export class SimulationRequestError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "SimulationRequestError";
    this.code = code;
  }
}

function isEvent(value: unknown): value is StreamEvent {
  if (!value || typeof value !== "object" || !("type" in value)) return false;
  const type = (value as { type?: unknown }).type;
  return type === "progress" || type === "result" || type === "error";
}

export async function consumeSimulationResponse(
  response: Response,
  onProgress: (stage: ProgressStage) => void,
) {
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      code?: string;
      message?: string;
    } | null;
    throw new SimulationRequestError(
      body?.code ?? "request_failed",
      body?.message ?? "The simulation request could not be started.",
    );
  }

  if (!response.body) {
    throw new SimulationRequestError(
      "empty_response",
      "The simulation returned an empty response.",
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let result: SimulationResult | undefined;

  const processLine = (line: string) => {
    if (!line.trim()) return;
    const value: unknown = JSON.parse(line);
    if (!isEvent(value)) {
      throw new SimulationRequestError(
        "invalid_response",
        "The simulator returned an invalid response.",
      );
    }
    if (value.type === "progress") onProgress(value.stage);
    if (value.type === "result") result = value.data;
    if (value.type === "error") {
      throw new SimulationRequestError(value.code, value.message);
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    lines.forEach(processLine);
    if (done) break;
  }

  if (buffer.trim()) processLine(buffer);

  if (!result) {
    throw new SimulationRequestError(
      "missing_result",
      "The simulation ended before a result was ready.",
    );
  }

  return result;
}
