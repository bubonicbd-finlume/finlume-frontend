import test from "node:test";
import assert from "node:assert/strict";
import { SUPPORTED_CURRENCIES, localizedMoney } from "../src/platform/locale.js";
import { aggregateByReportingCurrency, convertAmount, convertFinancialRecordsForReporting, convertTransactionsForReporting, fxRateStatus, transactionCurrency } from "../src/platform/currency.js";
import { financialSummary } from "../src/features/transactions/calculations.js";
import { categorySpendForMonth } from "../src/features/budgets/calculations.js";

test("NZD is supported without expanding the existing currency set", () => {
  assert.deepEqual(SUPPORTED_CURRENCIES, ["INR", "AUD", "AED", "USD", "NZD"]);
  assert.match(localizedMoney(12, "NZD", "en-NZ"), /NZ\$|\$/);
});

test("manual INR/NZD conversion requires an effective date and exposes staleness", () => {
  const rate = { nzdPerInr: 0.02, effectiveDate: "2026-11-01", source: "User input" };
  assert.equal(convertAmount(100, "INR", "NZD", rate), 2);
  assert.equal(convertAmount(2, "NZD", "INR", rate), 100);
  assert.equal(fxRateStatus(rate, "2026-11-12"), "current");
  assert.equal(fxRateStatus(rate, "2026-12-10"), "stale");
  assert.equal(convertAmount(1, "AUD", "NZD", rate), null);
});

test("legacy currency-less records inherit the account currency; totals never mix raw currencies", () => {
  assert.equal(transactionCurrency({ amount: 4 }), "INR");
  assert.equal(transactionCurrency({ amount: 4 }, "NZD"), "NZD");
  const rows = [{ amount: 100, currency: "INR" }, { amount: 2, currency: "NZD" }];
  const separate = aggregateByReportingCurrency(rows, "USD", null);
  assert.equal(separate.total, null);
  assert.deepEqual({ ...separate.totalsByCurrency }, { INR: 100, NZD: 2 });
  const converted = aggregateByReportingCurrency(rows, "NZD", { nzdPerInr: 0.02, effectiveDate: "2026-11-10" }, "INR", "2026-11-12");
  assert.equal(converted.total, 4);
});

test("financial summary converts into the selected reporting currency or marks it unavailable", () => {
  const rows = [
    { date: "2026-11-05", amount: 100, currency: "INR", type: "expense", category: "Food" },
    { date: "2026-11-06", amount: 2, currency: "NZD", type: "expense", category: "Food" },
  ];
  const options = { reportingCurrency: "NZD", fxRate: { nzdPerInr: 0.02, effectiveDate: "2026-11-01" } };
  assert.equal(financialSummary(rows, "all-time", "2026-11-12", options).spending, 4);
  const missing = financialSummary(rows, "all-time", "2026-11-12", { reportingCurrency: "NZD" });
  assert.equal(missing.spending, null);
  assert.equal(missing.currencyUnavailable, 1);
});

test("reporting conversion preserves source transactions and refuses stale conversion", () => {
  const row = { id: "x", amount: 100, currency: "INR", date: "2026-11-01" };
  const converted = convertTransactionsForReporting([row], "NZD", { nzdPerInr: 0.02, effectiveDate: "2026-11-10" }, "2026-11-12");
  assert.equal(converted.transactions[0].amount, 2);
  assert.equal(converted.transactions[0].currency, "NZD");
  assert.equal(row.amount, 100);
  const stale = convertTransactionsForReporting([row], "NZD", { nzdPerInr: 0.02, effectiveDate: "2026-09-01" }, "2026-11-12");
  assert.equal(stale.unavailable, true);
  assert.deepEqual(stale.missingCurrencies, ["INR"]);
});

test("saved financial records convert together or fail closed when the dated rate is unavailable", () => {
  const settings = {
    currency: "NZD",
    netWorthAccounts: [{ id: "a", balance: 100, currency: "INR" }],
    investments: [{ id: "i", costBasis: 50, currentValue: 60, currency: "NZD" }],
    subscriptions: [{ id: "s", amount: 10, currency: "INR" }]
  };
  const converted = convertFinancialRecordsForReporting(settings, "NZD", { nzdPerInr: 0.02, effectiveDate: "2026-11-01" }, "2026-11-12");
  assert.equal(converted.unavailable, false);
  assert.equal(converted.settings.netWorthAccounts[0].balance, 2);
  assert.equal(converted.settings.subscriptions[0].amount, 0.2);
  const unavailable = convertFinancialRecordsForReporting(settings, "NZD", null, "2026-11-12");
  assert.equal(unavailable.unavailable, true);
  assert.deepEqual(unavailable.missingCurrencies, ["INR"]);
});

test("budget category totals convert to reporting currency and mark missing values", () => {
  const rows = [
    { date: "2026-11-05", amount: 100, currency: "INR", type: "expense", category: "Food" },
    { date: "2026-11-06", amount: 2, currency: "NZD", type: "expense", category: "Food" },
  ];
  const converted = categorySpendForMonth(rows, "2026-11", { reportingCurrency: "NZD", fxRate: { nzdPerInr: 0.02, effectiveDate: "2026-11-01" }, today: "2026-11-12" });
  assert.equal(converted.get("Food"), 4);
  const unavailable = categorySpendForMonth(rows, "2026-11", { reportingCurrency: "NZD" });
  assert.equal(unavailable.currencyUnavailable, true);
});
