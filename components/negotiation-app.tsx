"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { Icon } from "@/components/icons";
import {
  MAX_GOAL_LENGTH,
  MAX_SITUATION_LENGTH,
  MIN_GOAL_LENGTH,
  MIN_SITUATION_LENGTH,
  SAFETY_INPUT_COPY,
  SAFETY_RESULT_COPY,
} from "@/lib/constants";
import {
  consumeSimulationResponse,
  SimulationRequestError,
} from "@/lib/client-stream";
import {
  SAMPLE_GOAL,
  SAMPLE_LEASE_NAME,
  SAMPLE_LEASE_PATH,
  SAMPLE_SITUATION,
} from "@/lib/sample-case";
import type {
  ProgressStage,
  SimulationMessage,
  SimulationResult,
} from "@/lib/schemas";
import { InputError, validateAttachment } from "@/lib/validation";

type View = "input" | "loading" | "result";
type LoadingMode = "initial" | "resimulate" | "goal";
type FieldErrors = Partial<Record<"situation" | "goal" | "attachment", string>>;

const INITIAL_STAGES: Array<{ stage: ProgressStage; label: string }> = [
  { stage: "understand", label: "Understanding the dispute..." },
  { stage: "draft", label: "Drafting three possible responses..." },
  { stage: "simulate", label: "Simulating the next three exchanges..." },
  { stage: "compare", label: "Comparing outcomes with your goal..." },
];

const RESIMULATION_STAGES = [
  { stage: "simulate" as const, label: "Simulating the downstream exchanges..." },
  { stage: "compare" as const, label: "Comparing the new outcome with your goal..." },
];

const GOAL_STAGES = INITIAL_STAGES.slice(1);

function stagesFor(mode: LoadingMode) {
  if (mode === "resimulate") return RESIMULATION_STAGES;
  if (mode === "goal") return GOAL_STAGES;
  return INITIAL_STAGES;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fieldValidation(situation: string, goal: string): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedSituation = situation.trim();
  const trimmedGoal = goal.trim();

  if (
    trimmedSituation.length < MIN_SITUATION_LENGTH ||
    trimmedSituation.length > MAX_SITUATION_LENGTH
  ) {
    errors.situation = `Use ${MIN_SITUATION_LENGTH.toLocaleString()}–${MAX_SITUATION_LENGTH.toLocaleString()} characters.`;
  }
  if (trimmedGoal.length < MIN_GOAL_LENGTH || trimmedGoal.length > MAX_GOAL_LENGTH) {
    errors.goal = `Use ${MIN_GOAL_LENGTH.toLocaleString()}–${MAX_GOAL_LENGTH.toLocaleString()} characters.`;
  }
  return errors;
}

function Brand() {
  return (
    <header className="flex items-center justify-between gap-5 border-b border-line py-6 sm:py-7">
      <p className="text-[15px] font-medium tracking-[-0.015em] text-copy">
        Negotiation Simulator
      </p>
      <p className="hidden text-xs text-muted sm:block">
        Decision support for difficult conversations
      </p>
    </header>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 border-t border-line px-1 py-3 text-xs leading-5 text-muted">
      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted/70" />
      <p>{children}</p>
    </div>
  );
}

function ErrorNotice({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-danger/25 bg-danger/6 px-4 py-3 text-sm leading-6 text-copy"
    >
      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-danger" />
      <p>{message}</p>
    </div>
  );
}

function LoadingPanel({
  mode,
  currentStage,
}: {
  mode: LoadingMode;
  currentStage: ProgressStage;
}) {
  const stages = stagesFor(mode);
  const currentIndex = Math.max(
    0,
    stages.findIndex(({ stage }) => stage === currentStage),
  );

  return (
    <main className="pt-16 pb-24 sm:pt-24" aria-live="polite" aria-busy="true">
      <div className="mx-auto max-w-xl text-center">
        <p className="mb-3 text-xs font-medium text-cyan">
          Preparing your scenario
        </p>
        <h1 className="font-display text-3xl font-medium tracking-[-0.025em] text-copy sm:text-4xl">
          Looking several moves ahead
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted">
          The future simulation is kept separate from your desired outcome, then
          compared with it at the end.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl border-y border-line py-2">
        <ol className="space-y-1">
          {stages.map(({ stage, label }, index) => {
            const done = index < currentIndex;
            const active = index === currentIndex;
            return (
              <li
                key={stage}
                className={`flex items-center gap-4 rounded-lg px-3 py-3.5 text-left transition-colors duration-200 ${
                  active ? "bg-panel text-copy" : "text-muted"
                }`}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full border text-[11px] ${
                    done
                      ? "border-cyan/25 bg-cyan/8 text-cyan"
                      : active
                        ? "border-cyan bg-cyan text-void"
                        : "border-line text-muted"
                  }`}
                >
                  {done ? <Icon name="check" className="size-3.5" /> : `0${index + 1}`}
                </span>
                <span className="text-sm">{label}</span>
                {active ? (
                  <span className="ml-auto flex gap-1" aria-label="In progress">
                    {[0, 1, 2].map((dot) => (
                      <span key={dot} className="size-1 rounded-full bg-cyan/65" />
                    ))}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}

function FileSummary({ file, onRemove }: { file: File; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-line bg-deep/55 px-4 py-3">
      <div className="grid size-9 shrink-0 place-items-center text-cyan">
        <Icon name="document" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-copy">{file.name}</p>
        <p className="mt-0.5 text-xs text-muted">{formatFileSize(file.size)}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="grid size-8 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-copy/5 hover:text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
        aria-label="Remove attachment"
      >
        <Icon name="x" />
      </button>
    </div>
  );
}

function CaseForm({
  situation,
  goal,
  attachment,
  errors,
  error,
  loadingSample,
  onSituation,
  onGoal,
  onAttachment,
  onRemoveAttachment,
  onLoadSample,
  onSubmit,
}: {
  situation: string;
  goal: string;
  attachment?: File;
  errors: FieldErrors;
  error?: string;
  loadingSample: boolean;
  onSituation: (value: string) => void;
  onGoal: (value: string) => void;
  onAttachment: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemoveAttachment: () => void;
  onLoadSample: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <main className="pb-20 pt-10 sm:pt-16">
      <div className="mb-10 sm:mb-12">
        <p className="mb-4 text-xs font-medium text-cyan">
          Negotiation decision support
        </p>
        <h1 className="font-display max-w-2xl text-[2.6rem] leading-[1.06] font-medium tracking-[-0.04em] text-copy sm:text-[3.7rem]">
          See where the next message may lead.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
          Describe the dispute and the outcome you want. We&apos;ll test possible
          replies, simulate the next three exchanges, and show one path to review.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {error ? <ErrorNotice message={error} /> : null}

        <div className="overflow-hidden rounded-[14px] border border-line bg-panel shadow-[0_18px_45px_rgba(27,29,26,0.05)]">
          <section className="p-5 sm:p-6">
            <div className="mb-3 flex items-end justify-between gap-4">
              <label htmlFor="situation" className="text-sm font-medium text-copy">
                What is happening?
              </label>
              <span className="text-[11px] text-muted">
                {situation.length.toLocaleString()} /{" "}
                {MAX_SITUATION_LENGTH.toLocaleString()}
              </span>
            </div>
            <textarea
              id="situation"
              name="situation"
              value={situation}
              onChange={(event) => onSituation(event.target.value)}
              maxLength={MAX_SITUATION_LENGTH}
              rows={7}
              aria-describedby={errors.situation ? "situation-error" : undefined}
              aria-invalid={Boolean(errors.situation)}
              placeholder="Describe the situation, what the other party said, and any evidence or constraints that matter."
              className="min-h-44 w-full resize-y rounded-lg border border-line bg-deep/45 px-4 py-3.5 text-[15px] leading-6 text-copy outline-none transition placeholder:text-muted/65 focus:border-cyan/55 focus:ring-3 focus:ring-cyan/8"
            />
            {errors.situation ? (
              <p id="situation-error" className="mt-2 text-xs text-danger">
                {errors.situation}
              </p>
            ) : null}
          </section>

          <section className="border-t border-line p-5 sm:p-6">
            <div className="mb-3 flex items-end justify-between gap-4">
              <label htmlFor="goal" className="text-sm font-medium text-copy">
                What outcome do you want?
              </label>
              <span className="text-[11px] text-muted">
                {goal.length.toLocaleString()} / {MAX_GOAL_LENGTH.toLocaleString()}
              </span>
            </div>
            <textarea
              id="goal"
              name="goal"
              value={goal}
              onChange={(event) => onGoal(event.target.value)}
              maxLength={MAX_GOAL_LENGTH}
              rows={3}
              aria-describedby={errors.goal ? "goal-error" : undefined}
              aria-invalid={Boolean(errors.goal)}
              placeholder="For example: recover at least $1,800 within two weeks, without formal proceedings."
              className="min-h-24 w-full resize-y rounded-lg border border-line bg-deep/45 px-4 py-3.5 text-[15px] leading-6 text-copy outline-none transition placeholder:text-muted/65 focus:border-cyan/55 focus:ring-3 focus:ring-cyan/8"
            />
            {errors.goal ? (
              <p id="goal-error" className="mt-2 text-xs text-danger">
                {errors.goal}
              </p>
            ) : null}
          </section>

          <section className="border-t border-line p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-copy">Supporting document</p>
                <p className="mt-1 text-xs text-muted">
                  Optional · PDF, DOCX, or TXT · 4 MB max
                </p>
              </div>
              {!attachment ? (
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-panel px-3.5 py-2 text-xs text-copy transition hover:border-cyan/35 hover:bg-deep/45 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cyan">
                  <Icon name="upload" />
                  Attach file
                  <input
                    type="file"
                    name="attachment"
                    accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                    onChange={onAttachment}
                    className="sr-only"
                  />
                </label>
              ) : null}
            </div>
            {attachment ? (
              <div className="mt-4">
                <FileSummary file={attachment} onRemove={onRemoveAttachment} />
              </div>
            ) : null}
            {errors.attachment ? (
              <p className="mt-2 text-xs text-danger">{errors.attachment}</p>
            ) : null}
          </section>
        </div>

        <Notice>{SAFETY_INPUT_COPY} Your input is sent to the OpenAI API.</Notice>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onLoadSample}
            disabled={loadingSample}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm text-muted transition hover:bg-copy/5 hover:text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-wait disabled:opacity-60"
          >
            <Icon name={loadingSample ? "refresh" : "document"} />
            {loadingSample ? "Loading sample..." : "Load sample rental dispute"}
          </button>
          <button
            type="submit"
            disabled={!situation.trim() || !goal.trim()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-5 text-sm font-medium text-void transition hover:bg-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-35"
          >
            Simulate the negotiation
            <Icon name="arrow" />
          </button>
        </div>
      </form>
    </main>
  );
}

function GoalEditor({
  goal,
  originalGoal,
  onGoal,
  onSubmit,
}: {
  goal: string;
  originalGoal: string;
  onGoal: (value: string) => void;
  onSubmit: () => void;
}) {
  const valid = goal.trim().length >= MIN_GOAL_LENGTH && goal.length <= MAX_GOAL_LENGTH;
  const changed = goal.trim() !== originalGoal.trim();
  return (
    <section className="rounded-[14px] border border-line bg-panel p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-4">
        <label htmlFor="result-goal" className="text-sm font-medium text-copy">
          Desired outcome
        </label>
        <span className="text-xs text-muted">
          Change and rerun
        </span>
      </div>
      <textarea
        id="result-goal"
        value={goal}
        onChange={(event) => onGoal(event.target.value)}
        maxLength={MAX_GOAL_LENGTH}
        rows={2}
        className="min-h-20 w-full resize-y rounded-lg border border-line bg-deep/45 px-4 py-3 text-sm leading-6 text-copy outline-none transition focus:border-cyan/55 focus:ring-3 focus:ring-cyan/8"
      />
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          disabled={!valid || !changed}
          onClick={onSubmit}
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-line bg-panel px-3.5 text-xs text-copy transition hover:border-cyan/30 hover:bg-deep/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Icon name="refresh" />
          Rerun toward this goal
        </button>
      </div>
    </section>
  );
}

function turnHeading(message: SimulationMessage) {
  if (message.turn === 1) return "Your reply · now";
  if (message.side === "user") return `Your reply · simulated turn ${message.turn}`;
  return `Their reply · simulated turn ${message.turn}`;
}

function ConversationMessage({
  message,
  draft,
  dirty,
  copied,
  highlighted,
  onDraft,
  onCopy,
  onRegenerate,
}: {
  message: SimulationMessage;
  draft: string;
  dirty: boolean;
  copied: boolean;
  highlighted: boolean;
  onDraft: (value: string) => void;
  onCopy: () => void;
  onRegenerate: () => void;
}) {
  const isUser = message.side === "user";
  return (
    <article
      className={`relative rounded-[14px] border p-5 transition-colors sm:p-6 ${
        isUser
          ? "ml-0 border-cyan/18 bg-panel sm:ml-9"
          : "mr-0 border-line bg-deep/40 sm:mr-9"
      } ${highlighted ? "regenerated" : ""}`}
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span
          className={`grid size-7 place-items-center rounded-full border text-[11px] ${
            isUser ? "border-cyan/25 text-cyan" : "border-line text-muted"
          }`}
        >
          {String(message.turn).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-muted">
            {turnHeading(message)}
          </p>
          <p className="mt-0.5 truncate text-sm font-medium text-copy">
            {message.speakerLabel}
          </p>
        </div>
        {message.turn === 1 ? (
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-xs text-muted transition hover:bg-copy/5 hover:text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            <Icon name={copied ? "check" : "copy"} />
            {copied ? "Copied" : "Copy response"}
          </button>
        ) : null}
      </div>

      {isUser ? (
        <>
          <label htmlFor={`message-${message.turn}`} className="sr-only">
            Edit {turnHeading(message)}
          </label>
          <textarea
            id={`message-${message.turn}`}
            value={draft}
            onChange={(event) => onDraft(event.target.value)}
            rows={5}
            maxLength={3_000}
            className="min-h-28 w-full resize-y rounded-lg border border-line bg-deep/40 px-4 py-3 text-sm leading-6 text-copy outline-none transition focus:border-cyan/55 focus:ring-3 focus:ring-cyan/8"
          />
          <div className="mt-3 flex min-h-9 items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
              <Icon name="edit" className="size-3.5" />
              Editing this changes only later turns
            </span>
            {dirty ? (
              <button
                type="button"
                onClick={onRegenerate}
                disabled={!draft.trim()}
                className="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg bg-cyan px-3.5 text-xs font-medium text-void transition hover:bg-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-35"
              >
                Update path
                <Icon name="arrow" />
              </button>
            ) : null}
          </div>
        </>
      ) : (
        <p className="whitespace-pre-wrap text-sm leading-7 text-copy/90">{draft}</p>
      )}
    </article>
  );
}

function OutcomePanel({ result }: { result: SimulationResult }) {
  const fitStyles = {
    close: "border-cyan/20 bg-cyan/7 text-cyan",
    partial: "border-caution/20 bg-caution/7 text-caution",
    far: "border-danger/20 bg-danger/7 text-danger",
  } as const;

  return (
    <section aria-labelledby="outcome-heading" className="mt-8 space-y-4">
      <div className="rounded-[14px] border border-line bg-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted">
              Path assessment
            </p>
            <h2 id="outcome-heading" className="mt-1 text-xl font-medium text-copy">
              Projected outcome
            </h2>
          </div>
          <span
            className={`rounded-full border px-3 py-1.5 text-[10px] font-medium tracking-[0.08em] uppercase ${fitStyles[result.outcome.goalFit]}`}
          >
            {result.outcome.goalFit}
          </span>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-copy">
          {result.outcome.projectedOutcome}
        </p>
        <div className="mt-5 grid gap-4 border-t border-line/70 pt-5 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium text-muted">
              Main assumption
            </p>
            <p className="mt-2 text-sm leading-6 text-copy/85">
              {result.outcome.keyAssumption}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-muted">
              Fit with your goal
            </p>
            <p className="mt-2 text-sm leading-6 text-copy/85">
              {result.outcome.goalFitReason}
            </p>
          </div>
        </div>
        {result.outcome.whatChanged ? (
          <div className="mt-5 border-t border-line/70 pt-5">
            <p className="text-[11px] font-medium text-cyan">
              What changed
            </p>
            <p className="mt-2 text-sm leading-6 text-copy/85">
              {result.outcome.whatChanged}
            </p>
          </div>
        ) : null}
      </div>
      <Notice>{SAFETY_RESULT_COPY}</Notice>
    </section>
  );
}

function ResultView({
  result,
  messageDrafts,
  goalDraft,
  error,
  copied,
  highlightFrom,
  onEditCase,
  onGoalDraft,
  onGoalSubmit,
  onMessageDraft,
  onRegenerate,
  onCopy,
}: {
  result: SimulationResult;
  messageDrafts: string[];
  goalDraft: string;
  error?: string;
  copied: boolean;
  highlightFrom?: number;
  onEditCase: () => void;
  onGoalDraft: (value: string) => void;
  onGoalSubmit: () => void;
  onMessageDraft: (turn: number, value: string) => void;
  onRegenerate: (turn: 1 | 3 | 5) => void;
  onCopy: () => void;
}) {
  return (
    <main className="pb-24 pt-7 sm:pt-11">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan">
            One projected path · three exchanges
          </p>
          <h1 className="font-display mt-2 text-3xl font-medium tracking-[-0.03em] text-copy sm:text-4xl">
            Review the path. Change the move.
          </h1>
        </div>
        <button
          type="button"
          onClick={onEditCase}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-transparent px-4 text-sm text-muted transition hover:border-cyan/25 hover:text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
        >
          <Icon name="edit" />
          Edit case
        </button>
      </div>

      <div className="space-y-5">
        {error ? <ErrorNotice message={error} /> : null}
        <GoalEditor
          goal={goalDraft}
          originalGoal={result.goal.originalText}
          onGoal={onGoalDraft}
          onSubmit={onGoalSubmit}
        />
      </div>

      <section className="mt-9" aria-labelledby="conversation-heading">
        <div className="mb-5 flex items-center gap-4">
          <h2 id="conversation-heading" className="text-sm font-medium text-copy">
            Negotiation path
          </h2>
          <div className="h-px flex-1 bg-line/70" />
          <span className="text-[11px] text-muted">
            Your turns are editable
          </span>
        </div>
        <div className="space-y-4">
          {result.messages.map((message, index) => (
            <ConversationMessage
              key={message.id}
              message={message}
              draft={messageDrafts[index] ?? message.content}
              dirty={(messageDrafts[index] ?? message.content) !== message.content}
              copied={message.turn === 1 && copied}
              highlighted={Boolean(highlightFrom && message.turn >= highlightFrom)}
              onDraft={(value) => onMessageDraft(message.turn, value)}
              onCopy={onCopy}
              onRegenerate={() => onRegenerate(message.turn as 1 | 3 | 5)}
            />
          ))}
        </div>
      </section>

      <OutcomePanel result={result} />
    </main>
  );
}

export function NegotiationApp() {
  const [view, setView] = useState<View>("input");
  const [situation, setSituation] = useState("");
  const [goal, setGoal] = useState("");
  const [attachment, setAttachment] = useState<File>();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string>();
  const [loadingSample, setLoadingSample] = useState(false);
  const [loadingMode, setLoadingMode] = useState<LoadingMode>("initial");
  const [progressStage, setProgressStage] = useState<ProgressStage>("understand");
  const [result, setResult] = useState<SimulationResult>();
  const [messageDrafts, setMessageDrafts] = useState<string[]>([]);
  const [goalDraft, setGoalDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [highlightFrom, setHighlightFrom] = useState<number>();
  const fileInputResetKey = useRef(0);

  const commitResult = (next: SimulationResult, highlight?: number) => {
    setResult(next);
    setMessageDrafts(next.messages.map((message) => message.content));
    setGoalDraft(next.goal.originalText);
    setCopied(false);
    setHighlightFrom(highlight);
    setView("result");
  };

  const runRequest = async (
    request: Promise<Response>,
    mode: LoadingMode,
    firstStage: ProgressStage,
    fallbackView: Exclude<View, "loading">,
    highlight?: number,
  ) => {
    setError(undefined);
    setLoadingMode(mode);
    setProgressStage(firstStage);
    setView("loading");
    try {
      const next = await consumeSimulationResponse(await request, setProgressStage);
      commitResult(next, highlight);
    } catch (caught) {
      const message =
        caught instanceof SimulationRequestError || caught instanceof Error
          ? caught.message
          : "The simulation could not be completed. Please try again.";
      setError(message);
      setView(fallbackView);
    }
  };

  const submitCase = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = fieldValidation(situation, goal);
    if (attachment) {
      try {
        validateAttachment(attachment);
      } catch (caught) {
        nextErrors.attachment =
          caught instanceof Error ? caught.message : "The attachment is not valid.";
      }
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formData = new FormData();
    formData.set("situation", situation.trim());
    formData.set("goal", goal.trim());
    if (attachment) formData.set("attachment", attachment);

    await runRequest(
      fetch("/api/simulate", { method: "POST", body: formData }),
      "initial",
      "understand",
      "input",
    );
  };

  const loadSample = async () => {
    setLoadingSample(true);
    setError(undefined);
    setFieldErrors({});
    setSituation(SAMPLE_SITUATION);
    setGoal(SAMPLE_GOAL);
    try {
      const response = await fetch(SAMPLE_LEASE_PATH);
      if (!response.ok) throw new Error("Sample lease unavailable.");
      const blob = await response.blob();
      setAttachment(
        new File([blob], SAMPLE_LEASE_NAME, { type: "application/pdf" }),
      );
    } catch {
      setError(
        "The sample case was loaded, but its lease could not be attached. You can still run the simulation without it.",
      );
    } finally {
      setLoadingSample(false);
    }
  };

  const changeAttachment = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      validateAttachment(file);
      setAttachment(file);
      setFieldErrors((current) => ({ ...current, attachment: undefined }));
    } catch (caught) {
      setFieldErrors((current) => ({
        ...current,
        attachment:
          caught instanceof InputError ? caught.message : "The attachment is not valid.",
      }));
    }
  };

  const removeAttachment = () => {
    setAttachment(undefined);
    fileInputResetKey.current += 1;
    setFieldErrors((current) => ({ ...current, attachment: undefined }));
  };

  const updateMessageDraft = (turn: number, value: string) => {
    setMessageDrafts((current) => {
      const next = [...current];
      next[turn - 1] = value;
      return next;
    });
  };

  const regenerateFrom = async (turn: 1 | 3 | 5) => {
    if (!result) return;
    const content = messageDrafts[turn - 1]?.trim();
    if (!content) return;
    await runRequest(
      fetch("/api/resimulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ result, editedTurn: turn, content }),
      }),
      "resimulate",
      "simulate",
      "result",
      turn + 1,
    );
  };

  const updateGoal = async () => {
    if (!result) return;
    await runRequest(
      fetch("/api/reframe-goal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ result, goal: goalDraft.trim() }),
      }),
      "goal",
      "draft",
      "result",
      1,
    );
  };

  const copyPresentResponse = async () => {
    const presentResponse = messageDrafts[0];
    if (!presentResponse) return;
    try {
      await navigator.clipboard.writeText(presentResponse);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1_800);
    } catch {
      setError("The response could not be copied. Select the text and copy it manually.");
    }
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-[880px] px-5 sm:px-7">
      <Brand />
      {view === "input" ? (
        <CaseForm
          key={fileInputResetKey.current}
          situation={situation}
          goal={goal}
          attachment={attachment}
          errors={fieldErrors}
          error={error}
          loadingSample={loadingSample}
          onSituation={(value) => {
            setSituation(value);
            setFieldErrors((current) => ({ ...current, situation: undefined }));
          }}
          onGoal={(value) => {
            setGoal(value);
            setFieldErrors((current) => ({ ...current, goal: undefined }));
          }}
          onAttachment={changeAttachment}
          onRemoveAttachment={removeAttachment}
          onLoadSample={loadSample}
          onSubmit={submitCase}
        />
      ) : null}
      {view === "loading" ? (
        <LoadingPanel mode={loadingMode} currentStage={progressStage} />
      ) : null}
      {view === "result" && result ? (
        <ResultView
          result={result}
          messageDrafts={messageDrafts}
          goalDraft={goalDraft}
          error={error}
          copied={copied}
          highlightFrom={highlightFrom}
          onEditCase={() => {
            setError(undefined);
            setView("input");
          }}
          onGoalDraft={setGoalDraft}
          onGoalSubmit={updateGoal}
          onMessageDraft={updateMessageDraft}
          onRegenerate={regenerateFrom}
          onCopy={copyPresentResponse}
        />
      ) : null}
    </div>
  );
}
