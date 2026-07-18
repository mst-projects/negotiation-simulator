import { MODEL } from "@/lib/constants";
import { attachmentInput, parseModelResponse } from "@/lib/openai-client";
import {
  CANDIDATE_INSTRUCTIONS,
  CONTINUATION_INSTRUCTIONS,
  GOAL_CANDIDATE_INSTRUCTIONS,
  REEVALUATION_INSTRUCTIONS,
  SELECTION_INSTRUCTIONS,
  SIMULATION_INSTRUCTIONS,
  UNDERSTAND_INSTRUCTIONS,
} from "@/lib/prompts";
import {
  CandidatesSchema,
  ContinuationSchema,
  GoalCandidatesSchema,
  NeutralPathSchema,
  ReevaluationSchema,
  SelectionSchema,
  UnderstandingSchema,
  type Candidate,
  type CaseContext,
  type Goal,
  type NeutralPath,
  type PathTurn,
  type ProgressStage,
  type ReframeGoalRequest,
  type ResimulateRequest,
  type SimulationMessage,
  type SimulationResult,
} from "@/lib/schemas";
import { assertClientMessages, assertPath } from "@/lib/validation";

type ProgressCallback = (stage: ProgressStage) => void;

type InitialPipelineInput = {
  situation: string;
  goal: string;
  attachment?: File;
  signal?: AbortSignal;
  onProgress: ProgressCallback;
};

function dataBlock(label: string, value: unknown) {
  return `${label}:\n${JSON.stringify(value, null, 2)}`;
}

async function understandCase({
  situation,
  goal,
  attachment,
  signal,
}: Omit<InitialPipelineInput, "onProgress">) {
  const content: Array<
    | { type: "input_text"; text: string }
    | Awaited<ReturnType<typeof attachmentInput>>
  > = [
    {
      type: "input_text",
      text: `${dataBlock("Situation supplied by the user", situation)}\n\n${dataBlock("Desired outcome supplied by the user", goal)}`,
    },
  ];

  if (attachment) content.push(await attachmentInput(attachment));

  return parseModelResponse({
    schema: UnderstandingSchema,
    schemaName: "case_understanding",
    instructions: UNDERSTAND_INSTRUCTIONS,
    input: [{ role: "user", content }],
    maxOutputTokens: 3_500,
    reasoningEffort: "low",
    signal,
  });
}

async function draftCandidates(
  context: CaseContext,
  goal: Goal,
  signal?: AbortSignal,
) {
  return parseModelResponse({
    schema: CandidatesSchema,
    schemaName: "response_candidates",
    instructions: CANDIDATE_INSTRUCTIONS,
    input: `${dataBlock("Neutral case context", context)}\n\n${dataBlock("Desired outcome and criteria", goal)}`,
    maxOutputTokens: 4_500,
    reasoningEffort: "low",
    signal,
  });
}

async function draftForNewGoal(
  context: CaseContext,
  goal: string,
  signal?: AbortSignal,
) {
  return parseModelResponse({
    schema: GoalCandidatesSchema,
    schemaName: "goal_and_response_candidates",
    instructions: GOAL_CANDIDATE_INSTRUCTIONS,
    input: `${dataBlock("Neutral case context", context)}\n\n${dataBlock("New desired outcome", goal)}`,
    maxOutputTokens: 4_800,
    reasoningEffort: "low",
    signal,
  });
}

function normalizePath(path: NeutralPath, candidate: Candidate) {
  const messages = path.messages.map((message, index) => ({
    ...message,
    turn: index + 1,
    side: index % 2 === 0 ? ("user" as const) : ("counterparty" as const),
  }));
  messages[0] = {
    turn: 1,
    side: "user",
    content: candidate.response,
  };
  assertPath(messages);
  return { ...path, messages };
}

async function simulateCandidate(
  context: CaseContext,
  candidate: Candidate,
  signal?: AbortSignal,
) {
  const path = await parseModelResponse({
    schema: NeutralPathSchema,
    schemaName: "goal_blind_negotiation_path",
    instructions: SIMULATION_INSTRUCTIONS,
    input: `${dataBlock("Neutral case context", context)}\n\n${dataBlock("Candidate response for turn 1", candidate)}`,
    maxOutputTokens: 6_000,
    reasoningEffort: "low",
    signal,
  });

  return normalizePath(path, candidate);
}

async function selectPath(
  paths: NeutralPath[],
  goal: Goal,
  signal?: AbortSignal,
) {
  return parseModelResponse({
    schema: SelectionSchema,
    schemaName: "path_selection",
    instructions: SELECTION_INSTRUCTIONS,
    input: `${dataBlock("Desired outcome and criteria", goal)}\n\n${dataBlock("Goal-blind candidate paths", paths)}`,
    maxOutputTokens: 2_500,
    signal,
  });
}

function toClientMessages(
  path: NeutralPath,
  context: CaseContext,
): SimulationMessage[] {
  const messages = path.messages.map((message) => ({
    id: `turn-${message.turn}`,
    turn: message.turn,
    side: message.side,
    speakerLabel:
      message.side === "user" ? context.userLabel : context.counterpartyLabel,
    content: message.content,
    editable: message.side === "user",
  }));
  assertClientMessages(messages);
  return messages;
}

function assembleResult({
  context,
  goal,
  paths,
  selection,
}: {
  context: CaseContext;
  goal: Goal;
  paths: NeutralPath[];
  selection: {
    selectedCandidateIndex: number;
    projectedOutcome: string;
    keyAssumption: string;
    goalFit: "close" | "partial" | "far";
    goalFitReason: string;
  };
}): SimulationResult {
  const selected = paths[selection.selectedCandidateIndex];
  if (!selected) throw new Error("The selected negotiation path is unavailable.");

  return {
    context,
    goal,
    messages: toClientMessages(selected, context),
    outcome: {
      projectedOutcome: selection.projectedOutcome,
      keyAssumption: selection.keyAssumption,
      goalFit: selection.goalFit,
      goalFitReason: selection.goalFitReason,
      whatChanged: null,
    },
    meta: {
      model: MODEL,
      candidatesTested: 3,
    },
  };
}

export async function runInitialPipeline({
  situation,
  goal: originalGoal,
  attachment,
  signal,
  onProgress,
}: InitialPipelineInput): Promise<SimulationResult> {
  onProgress("understand");
  const understanding = await understandCase({
    situation,
    goal: originalGoal,
    attachment,
    signal,
  });
  const goal: Goal = {
    originalText: originalGoal,
    criteria: understanding.goalCriteria,
  };

  onProgress("draft");
  const { candidates } = await draftCandidates(understanding.context, goal, signal);

  onProgress("simulate");
  const paths = await Promise.all(
    candidates.map((candidate) =>
      simulateCandidate(understanding.context, candidate, signal),
    ),
  );

  onProgress("compare");
  const selection = await selectPath(paths, goal, signal);

  return assembleResult({
    context: understanding.context,
    goal,
    paths,
    selection,
  });
}

function clientToPath(messages: SimulationMessage[]): PathTurn[] {
  return messages.map(({ turn, side, content }) => ({ turn, side, content }));
}

export async function runResimulation(
  request: ResimulateRequest,
  onProgress: ProgressCallback,
  signal?: AbortSignal,
): Promise<SimulationResult> {
  const fixedMessages = request.result.messages
    .filter((message) => message.turn <= request.editedTurn)
    .map((message) =>
      message.turn === request.editedTurn
        ? { ...message, content: request.content }
        : message,
    );
  const requestedTurns = Array.from(
    { length: 6 - request.editedTurn },
    (_, index) => request.editedTurn + index + 1,
  );

  onProgress("simulate");
  const continuation = await parseModelResponse({
    schema: ContinuationSchema,
    schemaName: "goal_blind_negotiation_continuation",
    instructions: CONTINUATION_INSTRUCTIONS,
    input: `${dataBlock("Neutral case context", request.result.context)}\n\n${dataBlock("Fixed negotiation history", clientToPath(fixedMessages))}\n\n${dataBlock("Generate only these turn numbers", requestedTurns)}`,
    maxOutputTokens: 5_000,
    reasoningEffort: "low",
    signal,
  });

  if (
    continuation.messages.length !== requestedTurns.length ||
    continuation.messages.some(
      (message, index) =>
        message.turn !== requestedTurns[index] ||
        message.side !== (message.turn % 2 === 1 ? "user" : "counterparty"),
    )
  ) {
    throw new Error("The model returned an invalid continuation.");
  }

  const combined = [
    ...clientToPath(fixedMessages),
    ...continuation.messages,
  ];
  assertPath(combined);

  onProgress("compare");
  const reevaluation = await parseModelResponse({
    schema: ReevaluationSchema,
    schemaName: "edited_path_evaluation",
    instructions: REEVALUATION_INSTRUCTIONS,
    input: `${dataBlock("Desired outcome and criteria", request.result.goal)}\n\n${dataBlock("Completed edited path", combined)}\n\n${dataBlock("Prior outcome", request.result.outcome)}`,
    maxOutputTokens: 2_500,
    signal,
  });

  const messages: SimulationMessage[] = combined.map((message) => ({
    id: `turn-${message.turn}`,
    turn: message.turn,
    side: message.side,
    speakerLabel:
      message.side === "user"
        ? request.result.context.userLabel
        : request.result.context.counterpartyLabel,
    content: message.content,
    editable: message.side === "user",
  }));
  assertClientMessages(messages);

  return {
    ...request.result,
    messages,
    outcome: {
      ...reevaluation,
      whatChanged: reevaluation.whatChanged,
    },
    meta: { model: MODEL, candidatesTested: 1 },
  };
}

export async function runGoalReframe(
  request: ReframeGoalRequest,
  onProgress: ProgressCallback,
  signal?: AbortSignal,
): Promise<SimulationResult> {
  onProgress("draft");
  const drafted = await draftForNewGoal(
    request.result.context,
    request.goal,
    signal,
  );
  const goal: Goal = {
    originalText: request.goal,
    criteria: drafted.goalCriteria,
  };

  onProgress("simulate");
  const paths = await Promise.all(
    drafted.candidates.map((candidate) =>
      simulateCandidate(request.result.context, candidate, signal),
    ),
  );

  onProgress("compare");
  const selection = await selectPath(paths, goal, signal);
  const result = assembleResult({
    context: request.result.context,
    goal,
    paths,
    selection,
  });

  return {
    ...result,
    outcome: {
      ...result.outcome,
      whatChanged: "The desired outcome changed, so all three present-response strategies and the full projected path were reconsidered.",
    },
  };
}
