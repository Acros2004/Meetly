import { test } from "node:test";
import assert from "node:assert/strict";
import OpenAI from "openai";

async function setup() {
  process.env.OPENAI_API_KEY = "test-key";

  const { getOpenAI } = await import("../src/server/lib/openai");

  const { handleSummary } = await import(
    "../src/server/modules/summary/summary.controller"
  );

  return {
    responses: getOpenAI().responses,
    handleSummary,
  };
}

function request(body: string, type = "application/json") {
  return new Request("https://example.test/api/summary", {
    method: "POST",
    headers: {
      "Content-Type": type,
    },
    body,
  });
}

test("Ошибочные запросы не доходят до OpenAI", async (t) => {
  const { responses, handleSummary } = await setup();

  const parse = t.mock.method(responses, "parse", async () => {
    throw new Error("Неожиданный вызов модели");
  });

  const cases = [
    [request("{"), 400],
    [request(JSON.stringify({ text: "   " })), 400],
    [request(JSON.stringify({ text: "я".repeat(24001) })), 413],
    [request("текст", "text/plain"), 415],
  ] as const;

  for (const [req, status] of cases) {
    const response = await handleSummary(req);

    assert.equal(response.status, status);
    assert.ok((await response.json()).error);
  }

  assert.equal(parse.mock.callCount(), 0);
});

test("Возвращает резюме без кэширования", async (t) => {
  const { responses, handleSummary } = await setup();

  const notes = {
    summary: "Обсудили продажи.",
    tasks: [],
  };

  t.mock.method(responses, "parse", async () => ({
    status: "completed",
    output_parsed: notes,
  }));

  const response = await handleSummary(
    request(JSON.stringify({ text: notes.summary })),
  );

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), notes);
});

test("При лимите OpenAI возвращает 429 без внутренних деталей", async (t) => {
  const { responses, handleSummary } = await setup();

  t.mock.method(responses, "parse", async () => {
    throw new OpenAI.RateLimitError(429, {}, "private-error", new Headers());
  });

  const response = await handleSummary(
    request(JSON.stringify({ text: "Встреча" })),
  );

  assert.equal(response.status, 429);

  const { error } = await response.json();

  assert.match(error, /лимит/i);
  assert.doesNotMatch(error, /private-error/);
});
test("Отсутствующий ключ даёт 503 без раскрытия настроек", async () => {
  const { handleSummary } = await setup();
  const key = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    const response = await handleSummary(
      request(JSON.stringify({ text: "Тест" })),
    );
    assert.equal(response.status, 503);
    assert.doesNotMatch(await response.text(), /OPENAI_API_KEY|test-key/);
  } finally {
    if (key) process.env.OPENAI_API_KEY = key;
  }
});

test("Некорректный JSON получает понятную ошибку на русском", async () => {
  const { handleSummary } = await setup();
  const result = await handleSummary(request("{"));
  assert.equal(result.status, 400);
  assert.match((await result.json()).error, /формат данных/);
});

test("Таймаут OpenAI возвращает 504", async (t) => {
  const { responses, handleSummary } = await setup();
  t.mock.method(responses, "parse", async () => {
    throw new OpenAI.APIConnectionTimeoutError();
  });
  const result = await handleSummary(
    request(JSON.stringify({ text: "Разговор" })),
  );
  assert.equal(result.status, 504);
});

test("Ошибка авторизации OpenAI возвращает 503", async (t) => {
  const { responses, handleSummary } = await setup();
  t.mock.method(responses, "parse", async () => {
    throw new OpenAI.AuthenticationError(401, {}, "private", new Headers());
  });
  const result = await handleSummary(
    request(JSON.stringify({ text: "Разговор" })),
  );
  assert.equal(result.status, 503);
  assert.doesNotMatch(await result.text(), /private/);
});

test("Запрос с другого сайта отклоняется", async () => {
  const { handleSummary } = await setup();
  const req = request(JSON.stringify({ text: "Разговор" }));
  req.headers.set("sec-fetch-site", "cross-site");
  assert.equal((await handleSummary(req)).status, 403);
});
