import test from "node:test";
import assert from "node:assert/strict";
import { allocationDrift, answerAssistantQuestion, assistantSummary, bankConnectionStatus, canAccessHousehold, createOfflineOperationQueue, goalFundingRecommendations, netWorthHistorySummary, normalizeBankTransactions, parseQuickCapture, privacyExportManifest, safeToSpend, taxWorkspaceSummary } from "../src/features/planning/automation.js";
import { buildBankSyncPlan, householdInvitePolicy } from "../src/features/planning/connectors.js";

test("safe-to-spend respects commitments, buffer and remaining budget", () => {
  assert.deepEqual(safeToSpend({ income: 5000, spent: 1800, committed: 1200, buffer: 500, budgetRemaining: 900, daysRemaining: 10 }), { available: 1500, safe: 900, daily: 90, daysRemaining: 10 });
});

test("goal funding recommendations distribute surplus against due dates", () => {
  const rows = goalFundingRecommendations([{ id: "g1", name: "Emergency", target: 1200, current: 0, dueDate: "2027-01-01" }, { id: "g2", name: "Trip", target: 600, current: 0, dueDate: "2026-12-01" }], 300, "2026-11-01");
  assert.equal(rows.length, 2);
  assert.ok(rows.every(row => row.recommendedMonthly >= 0));
  assert.ok(rows[1].recommendedMonthly > rows[0].recommendedMonthly);
});

test("portfolio drift and bank normalization produce safe, explainable records", () => {
  const drift = allocationDrift([{ assetClass: "Equity", currentValue: 800 }, { assetClass: "Debt", currentValue: 200 }], { Equity: 60, Debt: 40 });
  assert.equal(drift.find(row => row.assetClass === "Equity").action, "Reduce");
  const rows = normalizeBankTransactions([{ id: "x", date: "2026-11-05", description: "Salary", amount: -1000, currency: "INR" }], "demo");
  assert.deepEqual(rows[0], { id: "x", date: "2026-11-05", merchant: "Salary", amount: 1000, type: "income", currency: "INR", account: "demo", source: "demo", externalId: "x" });
});

test("household roles and assistant summary remain permission-scoped", () => {
  assert.equal(canAccessHousehold("viewer", "write"), false);
  assert.equal(canAccessHousehold("editor", "write"), true);
  const summary = assistantSummary({ income: 1000, spending: 700, goals: [{ target: 500, current: 100 }] });
  assert.equal(summary.savingsRate, 30);
  assert.match(summary.narrative, /monthly surplus/);
});

test("bank, offline, privacy, tax and net-worth services expose safe boundaries", () => {
  assert.equal(bankConnectionStatus({ status: "connected", provider: "demo" }).readOnly, true);
  const data = new Map();
  const storage = { getItem: key => data.get(key) || null, setItem: (key, value) => data.set(key, value) };
  const queue = createOfflineOperationQueue(storage);
  queue.enqueue({ id: "1", type: "expense" });
  assert.equal(queue.list().length, 1);
  assert.equal(privacyExportManifest({ settings: { token: "hidden", currency: "INR" } }).collections.settingsFields, 1);
  assert.equal(taxWorkspaceSummary({ income: 1000, deductions: 100, taxPaid: 50 }).taxableIncome, 900);
  assert.equal(netWorthHistorySummary([{ month: "2026-01", netWorth: 100 }, { month: "2026-02", netWorth: 120 }]).change, 20);
  assert.equal(answerAssistantQuestion("what can I safely spend?", { income: 1000, spent: 200 }).type, "safe_to_spend");
});

test("bank sync and household invitations are deduplicated and permission-scoped", () => {
  const plan = buildBankSyncPlan({ existing: [{ externalId: "old" }], incoming: [{ externalId: "old", date: "2026-11-01", amount: 10 }, { externalId: "new", date: "2026-11-02", amount: 20 }] });
  assert.equal(plan.additions.length, 1);
  assert.equal(householdInvitePolicy("viewer", "editor").allowed, false);
  assert.equal(householdInvitePolicy("owner", "viewer").expiresInDays, 7);
});

test("quick capture parses a concise manual expense without guessing unsafe fields", () => {
  assert.deepEqual(parseQuickCapture("₹450 dinner at Swiggy", "2026-11-26"), { date: "2026-11-26", amount: 450, type: "expense", merchant: "dinner at Swiggy", category: "Dining", source: "quick-capture" });
  assert.match(parseQuickCapture("coffee").error, /amount/);
});
