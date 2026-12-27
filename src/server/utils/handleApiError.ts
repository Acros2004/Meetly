import OpenAI from "openai";
import { ZodError } from "zod/v4";
import { MissingApiKeyError } from "../lib/openai";
import { InvalidSummaryError } from "../modules/summary/summary.validator";

export const handleApiError = (error: unknown) => {
  if (error instanceof OpenAI.RateLimitError) {
    return Response.json(
      { error: "Превышен лимит запросов. Попробуйте позже." },
      { status: 429 },
    );
  }

  if (error instanceof OpenAI.APIConnectionTimeoutError) {
    return Response.json(
      { error: "Превышено время ожидания. Повторите запрос." },
      { status: 504 },
    );
  }

  if (error instanceof OpenAI.APIConnectionError) {
    return Response.json(
      { error: "Не удалось подключиться к сервису анализа." },
      { status: 502 },
    );
  }

  if (
    error instanceof MissingApiKeyError ||
    error instanceof OpenAI.AuthenticationError ||
    error instanceof OpenAI.PermissionDeniedError
  ) {
    return Response.json(
      { error: "Сервис временно недоступен." },
      { status: 503 },
    );
  }

  if (
    error instanceof OpenAI.APIError ||
    error instanceof ZodError ||
    error instanceof InvalidSummaryError ||
    error instanceof SyntaxError
  ) {
    return Response.json(
      { error: "Ошибка при обработке встречи. Попробуйте ещё раз." },
      { status: 502 },
    );
  }

  return Response.json(
    { error: "Внутренняя ошибка сервера." },
    { status: 500 },
  );
};
