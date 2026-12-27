import { UNAVAILABLE } from "@/src/shared/constants/meeting.constants";
import type { Notes } from "@/src/shared/types/meeting.types";
import { isTask } from "@/src/shared/utils/isTask";


export const fetchSummary = async (
  text: string,
  signal: AbortSignal,
): Promise<Notes> => {
  let response: Response;
  let data: unknown;
  try {
    response = await fetch("/api/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.trim() }),
      signal,
    });
    data = await response.json();
  } catch (error) {
    if (signal.aborted) {
      throw new Error("Время ожидания истекло. Попробуйте ещё раз.");
    }
    if (error instanceof SyntaxError) throw new Error(UNAVAILABLE);
    throw new Error(
      "Не удалось связаться с сервером. Проверьте подключение и повторите попытку.",
    );
  }

  if (!data || typeof data !== "object") throw new Error(UNAVAILABLE);
  if (!response.ok) {
    const message =
      "error" in data && typeof data.error === "string" ? data.error : "";
    throw new Error(message || UNAVAILABLE);
  }
  const { summary, tasks } = data as Partial<Notes>;
  if (
    typeof summary !== "string" ||
    !summary.trim() ||
    !Array.isArray(tasks) ||
    !tasks.every(isTask)
  ) {
    throw new Error(UNAVAILABLE);
  }
  return { summary, tasks };
};
