import type { Notes } from "@/src/shared/types/meeting.types";
import { validateMeeting } from "@/src/shared/utils/validateMeeting";
import { formatMeeting } from "./formatMeeting";

export const FILE_TYPES = [".txt", ".md"];

export const readMeetingFile = async (file: File) => {
  const name = file.name.toLowerCase();
  if (!FILE_TYPES.some((ext) => name.endsWith(ext))) {
    throw new Error("Выберите текстовый файл .txt или .md.");
  }

  let text: string;
  try {
    const bytes = await file.arrayBuffer();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    text = decoder.decode(bytes).replace(/\r\n?/g, "\n");
  } catch {
    throw new Error("Не удалось прочитать файл. Сохраните его в UTF-8.");
  }

  if (text.includes("\0")) throw new Error("Нужен текстовый файл в UTF-8.");
  if (!text.trim()) throw new Error("Файл пуст. Выберите другой файл.");

  const message = validateMeeting(text);
  if (message) throw new Error(message);
  return text;
};

export const downloadMeeting = (notes: Notes, completed: readonly boolean[]) => {
  const text = formatMeeting(notes, {
    completed,
    includeQuotes: true,
  });
  const blob = new Blob(["\uFEFF", text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Meetly-итоги.txt";
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};