import test from "node:test";
import assert from "node:assert/strict";
import { finishUiMeasure, startUiMeasure } from "../src/platform/ui-performance.js";

test("UI measurements produce a non-negative duration without exposing payload data", () => {
  const started = startUiMeasure("transaction-filter");
  const duration = finishUiMeasure(started);
  assert.equal(typeof duration, "number");
  assert.ok(duration >= 0);
});

test("UI measurements can label failed saves without throwing", () => {
  const started = startUiMeasure("save-transactions");
  assert.equal(typeof finishUiMeasure(started, "error"), "number");
  assert.equal(finishUiMeasure(null), null);
});
