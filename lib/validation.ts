import {
  ACCEPTED_FILE_EXTENSIONS,
  ACCEPTED_FILE_TYPES,
  MAX_FILE_BYTES,
  MAX_GOAL_LENGTH,
  MAX_SITUATION_LENGTH,
  MIN_GOAL_LENGTH,
  MIN_SITUATION_LENGTH,
} from "@/lib/constants";
import type { PathTurn, SimulationMessage } from "@/lib/schemas";

export type InitialInput = {
  situation: string;
  goal: string;
  attachment?: File;
};

export class InputError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "InputError";
    this.code = code;
  }
}

function fileExtension(name: string) {
  return name.split(".").pop()?.toLowerCase() ?? "";
}

export function validateAttachment(file: File) {
  const extension = fileExtension(file.name);
  if (!ACCEPTED_FILE_EXTENSIONS.includes(extension as never)) {
    throw new InputError(
      "unsupported_file",
      "Attach a PDF, DOCX, or TXT file.",
    );
  }

  if (file.type && !ACCEPTED_FILE_TYPES.includes(file.type as never)) {
    throw new InputError(
      "unsupported_file",
      "The file type does not match PDF, DOCX, or TXT.",
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    throw new InputError("file_too_large", "The attachment must be 4 MB or less.");
  }

  if (file.size === 0) {
    throw new InputError("empty_file", "The attachment is empty.");
  }
}

export function parseInitialFormData(formData: FormData): InitialInput {
  const situationValue = formData.get("situation");
  const goalValue = formData.get("goal");
  const attachmentValue = formData.get("attachment");

  const situation = typeof situationValue === "string" ? situationValue.trim() : "";
  const goal = typeof goalValue === "string" ? goalValue.trim() : "";

  if (
    situation.length < MIN_SITUATION_LENGTH ||
    situation.length > MAX_SITUATION_LENGTH
  ) {
    throw new InputError(
      "invalid_situation",
      `Describe the situation in ${MIN_SITUATION_LENGTH.toLocaleString()}–${MAX_SITUATION_LENGTH.toLocaleString()} characters.`,
    );
  }

  if (goal.length < MIN_GOAL_LENGTH || goal.length > MAX_GOAL_LENGTH) {
    throw new InputError(
      "invalid_goal",
      `Describe the desired outcome in ${MIN_GOAL_LENGTH.toLocaleString()}–${MAX_GOAL_LENGTH.toLocaleString()} characters.`,
    );
  }

  const attachment =
    attachmentValue instanceof File && attachmentValue.size > 0
      ? attachmentValue
      : undefined;

  if (attachment) validateAttachment(attachment);

  return { situation, goal, attachment };
}

export function assertPath(messages: PathTurn[]) {
  if (messages.length !== 6) {
    throw new Error("The model returned an incomplete negotiation path.");
  }

  messages.forEach((message, index) => {
    const turn = index + 1;
    const side = turn % 2 === 1 ? "user" : "counterparty";
    if (message.turn !== turn || message.side !== side) {
      throw new Error("The model returned an invalid negotiation sequence.");
    }
  });
}

export function assertClientMessages(messages: SimulationMessage[]) {
  if (messages.length !== 6) {
    throw new Error("The negotiation path must contain six messages.");
  }

  messages.forEach((message, index) => {
    const turn = index + 1;
    const side = turn % 2 === 1 ? "user" : "counterparty";
    const editable = side === "user";
    if (
      message.turn !== turn ||
      message.side !== side ||
      message.editable !== editable
    ) {
      throw new Error("The negotiation path contains invalid turn metadata.");
    }
  });
}
