import { test } from "node:test";
import assert from "node:assert/strict";

async function setup() {
  process.env.OPENAI_API_KEY = "test-key";

  const { getOpenAI } = await import("../src/server/lib/openai");

  const { summarize } = await import(
    "../src/server/modules/summary/summary.service"
  );

  return {
    responses: getOpenAI().responses,
    summarize,
  };
}

test("Отклоняет незавершённый ответ модели", async (t) => {
  const { responses, summarize } = await setup();

  t.mock.method(responses, "parse", async () => ({
    status: "incomplete",
    output_parsed: null,
  }));

  await assert.rejects(
    summarize("Обсудили продажи.", new AbortController().signal),
    /Не удалось получить результат анализа/,
  );
});
