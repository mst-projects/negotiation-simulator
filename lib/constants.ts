export const MODEL = process.env.OPENAI_MODEL?.trim() || "gpt-5.6";

export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const MAX_SITUATION_LENGTH = 8_000;
export const MIN_SITUATION_LENGTH = 20;
export const MAX_GOAL_LENGTH = 2_000;
export const MIN_GOAL_LENGTH = 10;

export const ACCEPTED_FILE_EXTENSIONS = ["pdf", "docx", "txt"] as const;
export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
] as const;

export const SAFETY_INPUT_COPY =
  "AI-generated scenario—not legal advice or a prediction. Do not enter highly sensitive personal information.";

export const SAFETY_RESULT_COPY =
  "Review the assumptions before acting. Laws vary by location. Consider qualified legal advice for legal rights, deadlines, or high-stakes decisions.";
