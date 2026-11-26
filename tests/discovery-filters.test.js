import { test } from "node:test";
import { deepEqual, equal } from "node:assert/strict";
import { activeDiscoveryFilters, discoverySources, filterTransactionRows, importSessions, matchesDiscoveryFilters } from "../src/features/transactions/discovery-filters.js";

test("tag and source filters combine and older rows count as manual", () => {
  const rows = [
    { source: "csv", tags: ["Refund"] },
    { source: "pdf", tags: ["Refund"] },
    { tags: ["Transfer"] },
  ];
  deepEqual(rows.filter(row => matchesDiscoveryFilters(row, { tag: "Refund", source: "csv" })), [rows[0]]);
  deepEqual(discoverySources(rows), ["csv", "manual", "pdf"]);
  equal(matchesDiscoveryFilters(rows[2], { source: "manual" }), true);
});

test("an import session isolates only rows from that confirmed import", () => {
  const rows = [{ importSessionId: "one", source: "csv" }, { importSessionId: "two", source: "csv" }, { source: "csv" }];
  deepEqual(rows.filter(row => matchesDiscoveryFilters(row, { importSession: "one" })), [rows[0]]);
  deepEqual(importSessions(rows), ["two", "one"]);
});

test("active filters describe only applied constraints", () => {
  deepEqual(activeDiscoveryFilters({ search: " coffee ", account: "all", category: "all", tag: "Refund", source: "csv", reviewOnly: false, flaggedOnly: false, dateFrom: "", dateTo: "", amountMin: "", amountMax: "" }), ["Search: coffee", "Tag: Refund", "Source: csv"]);
});

test("search matches notes, subcategories and currencies after row edits", () => {
  const old = { id: "one", merchant: "Market", category: "Food", subcategory: "Produce", notes: "weekly shop", currency: "NZD", date: "2026-10-24", amount: 22, type: "expense", account: "Card", tags: [] };
  const filters = { search: "weekly shop", account: "all", category: "all", tag: "all", source: "all", importSession: "all", expenseOnly: false, reviewOnly: false, flaggedOnly: false, dateFrom: "", dateTo: "", amountMin: "", amountMax: "", sortBy: "date-desc" };
  const args = [{ selectedPeriod: "all-time" }, filters, { inPeriod: () => true, flaggedIds: new Set() }];
  deepEqual(filterTransactionRows([old], ...args), [old]);
  const edited = { ...old, notes: "holiday groceries" };
  deepEqual(filterTransactionRows([edited], ...args), []);
  deepEqual(filterTransactionRows([edited], args[0], { ...filters, search: "nzd" }, args[2]), [edited]);
});
