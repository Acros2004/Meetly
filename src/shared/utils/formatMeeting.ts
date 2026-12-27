import type { Notes } from "../types/meeting.types";

type FormatOptions = {
  completed?: readonly boolean[];
  includeQuotes?: boolean;
};

export const formatMeeting = (
  notes: Notes,
  { completed, includeQuotes = false }: FormatOptions = {},
) => {
  const tasks = notes.tasks.map((task, index) => {
    let mark = "-";

    if (completed) {
      mark = completed[index] ? "[x]" : "[ ]";
    }

    return [
      `${mark} ${task.action}`,
      task.owner && `Ответственный: ${task.owner}`,
      task.deadline && `Срок: ${task.deadline}`,
      includeQuotes && `Цитата: ${task.quote}`,
    ]
      .filter(Boolean)
      .join("\n");
  });

  return [
    "Резюме встречи",
    notes.summary,
    "",
    "Задачи",
    tasks.join("\n\n") || "На встрече не обсуждали задачи.",
  ].join("\n");
};