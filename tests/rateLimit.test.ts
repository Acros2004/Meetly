import { test } from "node:test";
import assert from "node:assert/strict";
import { createRateLimit } from "@/src/server/utils/rateLimit";

test("Лимит восстанавливается после окончания интервала", () => {
  const retryAfter = createRateLimit(2, 60_000);
  assert.equal(retryAfter(0), 0);
  assert.equal(retryAfter(4000), 0);
  assert.equal(retryAfter(5000), 55);
  assert.equal(retryAfter(60_000), 0);
});
