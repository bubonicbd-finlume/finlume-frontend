// Rates are manual user inputs. rate means NZD per 1 INR and is never presented
// as live. Legacy transactions without currency inherit the account currency.
export const LEGACY_TRANSACTION_CURRENCY = "INR";
export const FX_STALE_AFTER_DAYS = 30;

export function transactionCurrency(transaction, accountCurrency = LEGACY_TRANSACTION_CURRENCY) {
  return transaction?.currency || accountCurrency || LEGACY_TRANSACTION_CURRENCY;
}

export function fxRateStatus(rate, today = new Date().toISOString().slice(0, 10)) {
  const value = Number(rate?.nzdPerInr);
  if (!Number.isFinite(value) || value <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(rate?.effectiveDate || "")) return "missing";
  const age = (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${rate.effectiveDate}T00:00:00Z`)) / 86400000;
  return age < 0 || age > FX_STALE_AFTER_DAYS ? "stale" : "current";
}

export function convertAmount(amount, from, to, rate) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return null;
  if (from === to) return value;
  const fx = Number(rate?.nzdPerInr);
  if (!Number.isFinite(fx) || fx <= 0) return null;
  if (from === "INR" && to === "NZD") return value * fx;
  if (from === "NZD" && to === "INR") return value / fx;
  return null;
}

export function aggregateByReportingCurrency(transactions, reportingCurrency, rate, accountCurrency = LEGACY_TRANSACTION_CURRENCY, today = new Date().toISOString().slice(0, 10)) {
  const totals = Object.create(null);
  let total = 0;
  let unavailable = 0;
  for (const transaction of transactions || []) {
    const currency = transactionCurrency(transaction, accountCurrency);
    const amount = Number(transaction.amount) || 0;
    const converted = convertAmount(amount, currency, reportingCurrency, fxRateStatus(rate, today) === "current" ? rate : null);
    if (converted === null) { totals[currency] = (totals[currency] || 0) + amount; unavailable++; }
    else total += converted;
  }
  return { total: unavailable ? null : total, totalsByCurrency: totals, unavailable };
}

export function transactionDisplayAmount(transaction, displayCurrency = "INR") {
  const currency = transactionCurrency(transaction, displayCurrency);
  return { amount: Number(transaction?.amount) || 0, currency };
}

export function convertTransactionsForReporting(transactions, reportingCurrency = "INR", rate, today = new Date().toISOString().slice(0, 10)) {
  const usableRate = fxRateStatus(rate, today) === "current" ? rate : null;
  const converted = [];
  const totalsByCurrency = Object.create(null);
  const missingCurrencies = new Set();
  for (const transaction of transactions || []) {
    const currency = transactionCurrency(transaction);
    const amount = Number(transaction.amount) || 0;
    const value = convertAmount(amount, currency, reportingCurrency, usableRate);
    const totals = totalsByCurrency[currency] || { income: 0, expenses: 0 };
    if (transaction.type === "income") totals.income += amount;
    if (transaction.type === "expense") totals.expenses += amount;
    totalsByCurrency[currency] = totals;
    if (value === null) { missingCurrencies.add(currency); continue; }
    converted.push({ ...transaction, amount: value, currency: reportingCurrency });
  }
  return missingCurrencies.size
    ? { transactions: null, unavailable: true, missingCurrencies: [...missingCurrencies].sort(), totalsByCurrency }
    : { transactions: converted, unavailable: false, missingCurrencies: [], totalsByCurrency };
}

export function convertFinancialRecordsForReporting(settings = {}, reportingCurrency = settings.currency || "INR", rate, today = new Date().toISOString().slice(0, 10)) {
  const usableRate = fxRateStatus(rate, today) === "current" ? rate : null;
  const fields = [
    ["netWorthAccounts", ["balance", "originalPrincipal", "minPayment", "manualAdjustment"]],
    ["investments", ["costBasis", "currentValue", "fees", "dividends", "withdrawals", "withdrawnCostBasis", "sipAmount"]],
    ["savingsInstruments", ["principal", "maturityAmount"]],
    ["goals", ["target", "current", "plannedMonthly"]],
    ["subscriptions", ["amount"]],
    ["recurring", ["amount"]]
  ];
  const missingCurrencies = new Set();
  const next = { ...settings };
  for (const [collection, amountFields] of fields) {
    next[collection] = (settings[collection] || []).map(record => {
      const currency = transactionCurrency(record, "INR");
      const converted = { ...record, currency: reportingCurrency };
      for (const field of amountFields) {
        if (record[field] === undefined || record[field] === null || record[field] === "") continue;
        const value = convertAmount(record[field], currency, reportingCurrency, usableRate);
        if (value === null) missingCurrencies.add(currency);
        else converted[field] = value;
      }
      return converted;
    });
  }
  return missingCurrencies.size
    ? { settings: null, unavailable: true, missingCurrencies: [...missingCurrencies].sort() }
    : { settings: next, unavailable: false, missingCurrencies: [] };
}
