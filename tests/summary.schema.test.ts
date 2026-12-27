import { test } from "node:test";
import assert from "node:assert/strict";
import {
  requestSchema,
  notesSchema,
} from "../src/server/modules/summary/summary.schema";
import { LIMIT } from "@/src/shared/constants/meeting.constants";

for (const text of ["", "  \n\t", null, 123, undefined]) {
  test(`Отклоняет текст: ${JSON.stringify(text)}`, () => {
    assert.equal(requestSchema.safeParse({ text }).success, false);
  });
}

test("Удаляет пробелы по краям", () => {
  const data = requestSchema.parse({
    text: "  Текст встречи  ",
  });

  assert.equal(data.text, "Текст встречи");
});

test("Разрешает ровно LIMIT символов", () => {
  const text = "я".repeat(LIMIT);

  assert.ok(requestSchema.safeParse({ text }).success);

  assert.equal(requestSchema.safeParse({ text: text + "я" }).success, false);
});

test("Отклоняет ответ без списка задач", () => {
  assert.equal(notesSchema.safeParse({ summary: "Итоги" }).success, false);
});
