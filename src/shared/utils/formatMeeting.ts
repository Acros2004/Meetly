import type { Notes } from "../types/meeting.types";

export const formatMeeting = (notes: Notes) => {
  const lines = notes.tasks.map(
    ({ action, owner, deadline }) =>
      "- " +
      [
        action,
        owner && "Ответственный: " + owner,
        deadline && "Срок: " + deadline,
      ]
        .filter(Boolean)
        .join(" · "),
  );
  return [
    "Резюме встречи",
    notes.summary,
    "",
    "Задачи",
    ...(lines.length ? lines : ["На встрече не обсуждали задачи."]),
  ].join("\n");
};
