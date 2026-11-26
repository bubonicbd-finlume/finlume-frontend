const finite = value => Number.isFinite(Number(value)) ? Number(value) : 0;

export function safeToSpend({ income = 0, spent = 0, committed = 0, budgetRemaining = Infinity, buffer = 0, daysRemaining = 1 } = {}) {
  const days = Math.max(1, finite(daysRemaining));
  const available = finite(income) - finite(spent) - finite(committed) - Math.max(0, finite(buffer));
  const capped = Math.min(available, Number.isFinite(Number(budgetRemaining)) ? finite(budgetRemaining) : available);
  return { available: Math.max(0, available), safe: Math.max(0, capped), daily: Math.max(0, capped) / days, daysRemaining: days };
}

export function goalFundingRecommendations(goals = [], monthlySurplus = 0, today = new Date().toISOString().slice(0, 10)) {
  const surplus = Math.max(0, finite(monthlySurplus));
  const active = (goals || []).filter(goal => goal && goal.status !== "Completed" && finite(goal.target) > finite(goal.current));
  const weighted = active.map(goal => {
    const remaining = Math.max(0, finite(goal.target) - finite(goal.current));
    const due = Date.parse(`${goal.dueDate || today}T00:00:00Z`);
    const now = Date.parse(`${today}T00:00:00Z`);
    const months = Number.isFinite(due) ? Math.max(1, Math.ceil((due - now) / 86400000 / 30.4375)) : 12;
    const required = remaining / months;
    const priority = Math.max(1, finite(goal.priority) || 1);
    return { goal, remaining, months, required, priority };
  });
  const totalRequired = weighted.reduce((sum, row) => sum + row.required, 0);
  return weighted.map(row => {
    const allocation = totalRequired > 0 ? Math.min(row.required, surplus * row.required / totalRequired) : 0;
    return { id: row.goal.id, name: row.goal.name, requiredMonthly: row.required, recommendedMonthly: allocation, shortfall: Math.max(0, row.required - allocation), monthsRemaining: row.months };
  });
}

export function allocationDrift(investments = [], targets = {}) {
  const totals = new Map();
  for (const holding of investments || []) {
    const cls = holding?.assetClass || "Other";
    totals.set(cls, (totals.get(cls) || 0) + Math.max(0, finite(holding.currentValue)));
  }
  const total = [...totals.values()].reduce((sum, value) => sum + value, 0);
  return [...new Set([...totals.keys(), ...Object.keys(targets || {})])].map(assetClass => {
    const actual = total > 0 ? (totals.get(assetClass) || 0) / total * 100 : 0;
    const target = finite(targets?.[assetClass]);
    return { assetClass, actual, target, drift: actual - target, action: actual > target + 5 ? "Reduce" : actual < target - 5 ? "Increase" : "Hold" };
  });
}

export function normalizeBankTransactions(rows = [], source = "bank") {
  return (rows || []).filter(row => row && row.date && Number.isFinite(Number(row.amount))).map((row, index) => ({
    id: row.id || `${source}-${row.date}-${index}`,
    date: String(row.date).slice(0, 10), merchant: String(row.merchant || row.description || "Unknown transaction").trim(),
    amount: Math.abs(Number(row.amount)), type: row.type === "income" || Number(row.amount) < 0 ? "income" : "expense",
    currency: row.currency || "INR", account: row.account || source, source, externalId: row.externalId || row.id || null
  }));
}

export function canAccessHousehold(role, capability) {
  const permissions = { owner: ["read", "write", "invite", "delete"], editor: ["read", "write"], viewer: ["read"] };
  return (permissions[role] || []).includes(capability);
}

export function assistantSummary({ income = 0, spending = 0, savings = 0, debt = 0, goals = [] } = {}) {
  const net = finite(income) - finite(spending);
  const goalCount = (goals || []).filter(goal => finite(goal.target) > finite(goal.current)).length;
  return { net, savingsRate: finite(income) > 0 ? net / finite(income) * 100 : null, debt, goalCount, narrative: net >= 0 ? `You have ${goalCount} active goal${goalCount === 1 ? "" : "s"} and a monthly surplus of ${net.toFixed(2)}.` : `Spending is ${Math.abs(net).toFixed(2)} above recorded income this period.` };
}

export function bankConnectionStatus(connection = {}) {
  const status = ["connected", "needs_reauth", "disconnected", "error"].includes(connection.status) ? connection.status : "disconnected";
  return { status, provider: connection.provider || null, lastSyncedAt: connection.lastSyncedAt || null, readOnly: true, needsAction: status !== "connected" };
}

export function createOfflineOperationQueue(storage, key = "finlume-offline-queue") {
  const read = () => { try { const value = JSON.parse(storage?.getItem(key) || "[]"); return Array.isArray(value) ? value : []; } catch { return []; } };
  const write = value => { try { storage?.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  return {
    list: read,
    enqueue(operation) { const next = [...read(), { ...operation, queuedAt: operation.queuedAt || new Date().toISOString() }]; return write(next) ? next : null; },
    remove(id) { const next = read().filter(item => item.id !== id); return write(next) ? next : null; },
    clear() { return write([]); }
  };
}

export function privacyExportManifest({ transactions = [], documents = [], settings = {} } = {}) {
  return { generatedAt: new Date().toISOString(), collections: { transactions: transactions.length, documents: documents.length, settingsFields: Object.keys(settings).filter(key => !/password|secret|token|vault/i.test(key)).length }, excludes: ["passwords", "session tokens", "vault secrets"] };
}

export function netWorthHistorySummary(history = []) {
  const rows = (history || []).filter(row => row && row.month && Number.isFinite(Number(row.netWorth))).sort((a, b) => a.month.localeCompare(b.month));
  if (!rows.length) return { rows: [], change: null, changePct: null, peak: null };
  const first = rows[0].netWorth, last = rows[rows.length - 1].netWorth, peak = rows.reduce((best, row) => row.netWorth > best.netWorth ? row : best, rows[0]);
  return { rows, change: last - first, changePct: first ? (last - first) / Math.abs(first) * 100 : null, peak };
}

export function taxWorkspaceSummary({ income = 0, deductions = 0, capitalGains = 0, dividends = 0, taxPaid = 0 } = {}) {
  const taxable = Math.max(0, finite(income) + finite(capitalGains) + finite(dividends) - Math.max(0, finite(deductions)));
  return { taxableIncome: taxable, taxPaid: Math.max(0, finite(taxPaid)), estimatedBalance: taxable - Math.max(0, finite(taxPaid)), inputs: ["income", "deductions", "capitalGains", "dividends", "taxPaid"] };
}

export function answerAssistantQuestion(question, context = {}) {
  const q = String(question || "").toLowerCase();
  const summary = assistantSummary(context);
  if (/safe|spend|afford/.test(q)) return { type: "safe_to_spend", answer: safeToSpend(context) };
  if (/debt|loan/.test(q)) return { type: "debt", answer: `Recorded debt is ${finite(context.debt).toFixed(2)}.` };
  if (/goal/.test(q)) return { type: "goals", answer: `${summary.goalCount} active goal${summary.goalCount === 1 ? "" : "s"} need funding.` };
  return { type: "summary", answer: summary.narrative };
}

export function parseQuickCapture(input, today = new Date().toISOString().slice(0, 10)) {
  const text = String(input || "").trim();
  const amountMatch = text.match(/(?:₹|rs\.?|inr\s*)?([0-9][0-9,]*(?:\.\d{1,2})?)/i);
  if (!amountMatch) return { error: "Add an amount, for example: ₹450 dinner at Swiggy." };
  const amount = Number(amountMatch[1].replace(/,/g, ""));
  const merchant = text.replace(amountMatch[0], "").replace(/^\s*(for|on|at)\s+/i, "").trim() || "Quick entry";
  return { date: today, amount, type: /\b(received|salary|income|refund)\b/i.test(text) ? "income" : "expense", merchant, category: /\b(food|dinner|lunch|breakfast|restaurant)\b/i.test(text) ? "Dining" : "Needs review", source: "quick-capture" };
}
