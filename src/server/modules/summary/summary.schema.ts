import { EMPTY, LIMIT, TOO_LONG } from "@/src/shared/constants/meeting.constants";
import type { Notes } from "@/src/shared/types/meeting.types";
import { z } from "zod/v4";

export const requestSchema = z.object(
  {
    text: z
      .string({ error: "Передайте текст встречи." })
      .max(LIMIT, TOO_LONG)
      .trim()
      .min(1, EMPTY),
  },
  { error: "Некорректный формат данных встречи." },
);

const taskSchema = z.strictObject({
  action: z.string().trim(),
  owner: z.string().trim().nullable(),
  deadline: z.string().trim().nullable(),
  quote: z.string().trim(),
});

export const notesSchema = z.strictObject({
  summary: z.string().trim(),
  tasks: z.array(taskSchema),
}) satisfies z.ZodType<Notes>;
