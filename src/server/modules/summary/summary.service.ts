import { zodTextFormat } from "openai/helpers/zod";
import { InvalidSummaryError, verify } from "./summary.validator";
import { notesSchema } from "./summary.schema";
import { instructions } from "./summary.prompt";
import { getOpenAI } from "../../lib/openai";
import { openAIConfig } from "../../config/openai.config";

export const summarize = async (text: string, signal: AbortSignal) => {
  const openai = getOpenAI();

  const response = await openai.responses.parse(
    {
      model: openAIConfig.model,
      instructions,
      input: text,
      store: false,
      max_output_tokens: 5000,
      text: {
        format: zodTextFormat(notesSchema, "meeting_summary"),
      },
    },
    { signal },
  );

  if (response.status !== "completed" || !response.output_parsed) {
    throw new InvalidSummaryError("Не удалось получить результат анализа.");
  }
  return verify(response.output_parsed, text);
};
