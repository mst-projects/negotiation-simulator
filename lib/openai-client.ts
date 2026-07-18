import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { ZodError, type z } from "zod";

import { MODEL } from "@/lib/constants";

let client: OpenAI | undefined;

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  client ??= new OpenAI({ apiKey });
  return client;
}

export type ModelInput = Parameters<OpenAI["responses"]["parse"]>[0]["input"];

type ParseOptions<TSchema extends z.ZodType> = {
  schema: TSchema;
  schemaName: string;
  instructions: string;
  input: ModelInput;
  maxOutputTokens?: number;
  reasoningEffort?: "minimal" | "low" | "medium";
  signal?: AbortSignal;
};

export async function parseModelResponse<TSchema extends z.ZodType>({
  schema,
  schemaName,
  instructions,
  input,
  maxOutputTokens = 4_000,
  reasoningEffort = "low",
  signal,
}: ParseOptions<TSchema>): Promise<z.output<TSchema>> {
  const run = async () => {
    const response = await getClient().responses.parse(
      {
        model: MODEL,
        instructions,
        input,
        max_output_tokens: maxOutputTokens,
        reasoning: { effort: reasoningEffort },
        store: false,
        text: {
          format: zodTextFormat(schema, schemaName),
        },
      },
      { signal },
    );

    if (!response.output_parsed) {
      throw new StructuredResponseError();
    }

    return schema.parse(response.output_parsed);
  };

  try {
    return await run();
  } catch (error) {
    if (error instanceof StructuredResponseError || error instanceof ZodError) {
      return run();
    }
    throw error;
  }
}

class StructuredResponseError extends Error {
  constructor() {
    super("The model did not return a valid structured response.");
    this.name = "StructuredResponseError";
  }
}

export async function attachmentInput(file: File) {
  const data = Buffer.from(await file.arrayBuffer()).toString("base64");
  const mediaType = file.type || "application/octet-stream";

  return {
    type: "input_file" as const,
    filename: file.name,
    file_data: `data:${mediaType};base64,${data}`,
    detail: "low" as const,
  };
}
