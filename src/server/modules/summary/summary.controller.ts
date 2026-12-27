import { summarize } from "./summary.service";
import { requestSchema } from "./summary.schema";
import { summaryRetryAfter } from "../../utils/rateLimit";
import { handleApiError } from "../../utils/handleApiError";

export const handleSummary = async (request: Request) => {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json(
      { error: "Откройте Meetly в отдельной вкладке." },
      { status: 403 },
    );
  }

  const type = request.headers.get("content-type")?.split(";")[0];
  if (type?.trim().toLowerCase() !== "application/json") {
    return Response.json(
      { error: "Неверный формат запроса." },
      { status: 415 },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return Response.json(
      { error: issue.message },
      { status: issue.code === "too_big" ? 413 : 400 },
    );
  }

  const retryAfter = summaryRetryAfter();
  if (retryAfter) {
    return Response.json(
      { error: "Слишком много запросов. Повторите попытку через минуту." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  try {
    const notes = await summarize(parsed.data.text, request.signal);
    return Response.json(notes, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleApiError(error);
  }
};
