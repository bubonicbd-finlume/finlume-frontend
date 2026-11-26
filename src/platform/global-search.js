const LIMIT = 6;

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const hasId = value => (typeof value.id === "string" && value.id.length > 0) || typeof value.id === "number";
const matches = (value, query) => typeof value === "string" && value.toLowerCase().includes(query);

export function computeGlobalSearchResults(query, sources = {}) {
  const q = typeof query === "string" ? query.trim().toLowerCase() : "";
  const empty = { transactions: [], documents: [], investments: [] };
  if (q.length < 2) return empty;
  const transactions = Array.isArray(sources.transactions) ? sources.transactions : [];
  const documents = Array.isArray(sources.documents) ? sources.documents : [];
  const investments = Array.isArray(sources.investments) ? sources.investments : [];

  return {
    transactions: transactions.filter(row => isRecord(row) && hasId(row) &&
      typeof row.merchant === "string" && typeof row.category === "string" &&
      typeof row.date === "string" && Number.isFinite(row.amount) &&
      (matches(row.merchant, q) || matches(row.category, q) ||
        (Array.isArray(row.tags) && row.tags.some(tag => matches(tag, q)))))
      .sort((a, b) => a.date < b.date ? 1 : -1).slice(0, LIMIT),
    documents: documents.filter(row => isRecord(row) && hasId(row) && matches(row.filename, q)).slice(0, LIMIT),
    investments: investments.filter(row => isRecord(row) && hasId(row) &&
      typeof row.name === "string" && Number.isFinite(row.currentValue) &&
      (matches(row.name, q) || matches(row.assetClass, q) || matches(row.purpose, q)))
      .slice(0, LIMIT),
  };
}

export const COMMAND_ACTIONS = Object.freeze([
  { id: "dashboard", label: "Open Dashboard", shortcut: "g d", tab: "dashboard" },
  { id: "transactions", label: "Open Transactions", shortcut: "g t", tab: "transactions" },
  { id: "budgets", label: "Open Budgets", shortcut: "g b", tab: "budgets" },
  { id: "goals", label: "Open Goals", shortcut: "g g", tab: "goals" },
  { id: "investments", label: "Open Investments", shortcut: "g i", tab: "investments" },
  { id: "new-transaction", label: "Add transaction", shortcut: "n t", action: "new-transaction" },
  { id: "new-goal", label: "Create goal", shortcut: "n g", action: "new-goal" },
  { id: "new-note", label: "Create note", shortcut: "n n", action: "new-note" }
]);

export function computeCommandActions(query = "") {
  const q = String(query).trim().toLowerCase();
  return q ? COMMAND_ACTIONS.filter(command => `${command.label} ${command.shortcut}`.toLowerCase().includes(q)) : [...COMMAND_ACTIONS];
}

export function commandForShortcut(shortcut) {
  const value = String(shortcut || "").trim().toLowerCase();
  return COMMAND_ACTIONS.find(command => command.shortcut === value) || null;
}
