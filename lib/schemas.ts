import { z } from "zod";

export const GoalFitSchema = z.enum(["close", "partial", "far"]);

export const CaseContextSchema = z.object({
  caseBrief: z.string().min(1).max(2_000),
  knownFacts: z.array(z.string().min(1).max(500)).max(12),
  disputedFacts: z.array(z.string().min(1).max(500)).max(12),
  documentTerms: z.array(z.string().min(1).max(500)).max(12),
  assumptions: z.array(z.string().min(1).max(500)).max(10),
  userLabel: z.string().min(1).max(80),
  counterpartyLabel: z.string().min(1).max(80),
});

export const GoalSchema = z.object({
  originalText: z.string().min(1).max(2_000),
  criteria: z.array(z.string().min(1).max(400)).min(1).max(8),
});

export const UnderstandingSchema = z.object({
  context: CaseContextSchema,
  goalCriteria: z.array(z.string().min(1).max(400)).min(1).max(8),
});

export const CandidateSchema = z.object({
  strategyLabel: z.string().min(1).max(80),
  strategyRationale: z.string().min(1).max(500),
  response: z.string().min(1).max(3_000),
});

export const CandidatesSchema = z.object({
  candidates: z.array(CandidateSchema).length(3),
});

export const GoalCandidatesSchema = z.object({
  goalCriteria: z.array(z.string().min(1).max(400)).min(1).max(8),
  candidates: z.array(CandidateSchema).length(3),
});

export const PathTurnSchema = z.object({
  turn: z.number().int().min(1).max(6),
  side: z.enum(["user", "counterparty"]),
  content: z.string().min(1).max(3_000),
});

export const NeutralPathSchema = z.object({
  messages: z.array(PathTurnSchema).length(6),
  neutralOutcome: z.string().min(1).max(1_000),
  mainAssumption: z.string().min(1).max(500),
  negotiationRisk: z.string().min(1).max(500),
});

export const ContinuationSchema = z.object({
  messages: z.array(PathTurnSchema).min(1).max(5),
  neutralOutcome: z.string().min(1).max(1_000),
  mainAssumption: z.string().min(1).max(500),
  negotiationRisk: z.string().min(1).max(500),
});

export const SelectionSchema = z.object({
  selectedCandidateIndex: z.number().int().min(0).max(2),
  projectedOutcome: z.string().min(1).max(1_000),
  keyAssumption: z.string().min(1).max(500),
  goalFit: GoalFitSchema,
  goalFitReason: z.string().min(1).max(500),
});

export const ReevaluationSchema = z.object({
  projectedOutcome: z.string().min(1).max(1_000),
  keyAssumption: z.string().min(1).max(500),
  goalFit: GoalFitSchema,
  goalFitReason: z.string().min(1).max(500),
  whatChanged: z.string().min(1).max(700),
});

export const SimulationMessageSchema = z.object({
  id: z.string().min(1).max(40),
  turn: z.number().int().min(1).max(6),
  side: z.enum(["user", "counterparty"]),
  speakerLabel: z.string().min(1).max(80),
  content: z.string().min(1).max(3_000),
  editable: z.boolean(),
});

export const OutcomeSchema = z.object({
  projectedOutcome: z.string().min(1).max(1_000),
  keyAssumption: z.string().min(1).max(500),
  goalFit: GoalFitSchema,
  goalFitReason: z.string().min(1).max(500),
  whatChanged: z.string().min(1).max(700).nullable(),
});

export const SimulationResultSchema = z.object({
  context: CaseContextSchema,
  goal: GoalSchema,
  messages: z.array(SimulationMessageSchema).length(6),
  outcome: OutcomeSchema,
  meta: z.object({
    model: z.string().min(1).max(100),
    candidatesTested: z.number().int().min(1).max(3),
  }),
});

export const ResimulateRequestSchema = z.object({
  result: SimulationResultSchema,
  editedTurn: z.union([z.literal(1), z.literal(3), z.literal(5)]),
  content: z.string().trim().min(1).max(3_000),
});

export const ReframeGoalRequestSchema = z.object({
  result: SimulationResultSchema,
  goal: z.string().trim().min(10).max(2_000),
});

export type CaseContext = z.infer<typeof CaseContextSchema>;
export type Goal = z.infer<typeof GoalSchema>;
export type Candidate = z.infer<typeof CandidateSchema>;
export type PathTurn = z.infer<typeof PathTurnSchema>;
export type NeutralPath = z.infer<typeof NeutralPathSchema>;
export type Outcome = z.infer<typeof OutcomeSchema>;
export type SimulationMessage = z.infer<typeof SimulationMessageSchema>;
export type SimulationResult = z.infer<typeof SimulationResultSchema>;
export type ResimulateRequest = z.infer<typeof ResimulateRequestSchema>;
export type ReframeGoalRequest = z.infer<typeof ReframeGoalRequestSchema>;

export type ProgressStage = "understand" | "draft" | "simulate" | "compare";

export type StreamEvent =
  | { type: "progress"; stage: ProgressStage }
  | { type: "result"; data: SimulationResult }
  | { type: "error"; code: string; message: string };
