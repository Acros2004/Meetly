import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchSummary } from "@/src/features/meeting/api/fetchSummary";
import { UNAVAILABLE } from "@/src/shared/constants/meeting.constants";

const text = "Аня подготовит макет.";

const notes = {
  summary: "Обсудили макет.",
  tasks: [
    {
      action: "Подготовить макет",
      owner: "Аня",
      deadline: null,
      quote: text,
    },
  ],
};

test("Отправляет POST с очищенным текстом и переданным сигналом", async (t) => {
  const { signal } = new AbortController();

  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json(notes),
  );

  const result = await fetchSummary(`  ${text}  `, signal);

  const [url, options] = fetch.mock.calls[0].arguments;

  assert.equal(url, "/api/summary");
  assert.equal(options?.method, "POST");
  assert.deepEqual(options?.headers, {
    "Content-Type": "application/json",
  });
  assert.equal(options?.body, JSON.stringify({ text }));
  assert.equal(options?.signal, signal);
  assert.deepEqual(result, notes);
});

test("Принимает пустой список задач", async (t) => {
  const empty = {
    summary: "Обсудили продажи.",
    tasks: [],
  };

  t.mock.method(globalThis, "fetch", async () => Response.json(empty));

  const result = await fetchSummary(
    empty.summary,
    new AbortController().signal,
  );

  assert.deepEqual(result, empty);
});

test("Показывает ошибку сервера и допускает повторный запрос", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json(notes),
  );

  fetch.mock.mockImplementationOnce(async () =>
    Response.json({ error: "Попробуйте позже." }, { status: 429 }),
  );

  await assert.rejects(fetchSummary(text, new AbortController().signal), {
    message: "Попробуйте позже.",
  });

  const result = await fetchSummary(text, new AbortController().signal);

  assert.deepEqual(result, notes);
  assert.equal(fetch.mock.callCount(), 2);
});

test("Обрабатывает сетевую ошибку", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new TypeError("Failed to fetch");
  });

  await assert.rejects(
    fetchSummary(text, new AbortController().signal),
    /Проверьте подключение/,
  );
});

test("Обрабатывает отмену запроса во время загрузки", async (t) => {
  const controller = new AbortController();

  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, options: RequestInit) => {
      const signal = options.signal;

      if (!signal) {
        throw new Error("Сигнал не передан");
      }

      return new Promise<Response>((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), {
          once: true,
        });
      });
    },
  );

  const pending = fetchSummary(text, controller.signal);

  controller.abort();

  await assert.rejects(pending, /Время ожидания истекло/);
});

const invalidResponses = [
  ["HTML вместо JSON", new Response("<html>")],
  ["Ответ без сообщения об ошибке", Response.json({}, { status: 500 })],
  ["Отсутствует список задач", Response.json({ summary: "Итоги" })],
  ["Пустое резюме", Response.json({ ...notes, summary: "  " })],
  ["Повреждённая задача", Response.json({ ...notes, tasks: [null] })],
  ["Вместо объекта пришёл null", Response.json(null)],
] as const;

for (const [name, response] of invalidResponses) {
  test(name, async (t) => {
    t.mock.method(globalThis, "fetch", async () => response.clone());

    await assert.rejects(fetchSummary(text, new AbortController().signal), {
      message: UNAVAILABLE,
    });
  });
}
