import assert from "node:assert/strict";
import { it } from "node:test";
import { grossRevenue } from "../src/lib/revenue.ts";

it("matches the published scenarios at 5 euro per month", () => {
  for (const [subscribers, monthly] of [
    [1000, 5000],
    [2000, 10000],
    [5000, 25000],
    [10000, 50000],
  ] as const) {
    assert.deepEqual(grossRevenue(subscribers, 5), { monthly, annual: monthly * 12 });
  }
});
