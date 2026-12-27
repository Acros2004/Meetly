import type { Notes } from "@/src/shared/types/meeting.types";

export class InvalidSummaryError extends Error {}

const normalize = (value: string) => value.replace(/\s+/gu, " ").trim();

const hasDeadline = (value: string) => {
  const words = value.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.some(
    (word) => !["до", "к", "на", "в", "по", "во", "с", "через"].includes(word),
  );
};

export function verify(notes: Notes, transcript: string): Notes {
  const source = normalize(transcript);
  if (!notes.summary.trim()) throw new InvalidSummaryError("Пустое резюме");

  const tasks = notes.tasks.map((task) => {
    const quote = normalize(task.quote);
    if (!task.action.trim() || !quote || !source.includes(quote)) {
      throw new InvalidSummaryError("Задача не подтверждена цитатой");
    }

    const owner = normalize(task.owner ?? "");
    const deadline = normalize(task.deadline ?? "");
    return {
      ...task,
      owner: owner || null,
      deadline: hasDeadline(deadline) ? deadline : null,
    };
  });

  return { ...notes, tasks };
}