import { fromMinor, safeMinor, sumMoney } from "../../platform/money.js";
import { convertAmount, fxRateStatus, transactionCurrency } from "../../platform/currency.js";

function number(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseDate(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(Date.UTC(year, (month || 1) - 1, day || 1));
}

function convertRecordAmount(record, amount, options = {}) {
  if (!options.reportingCurrency) return { value: Number(amount) || 0, unavailable: false, currency: record?.currency || "INR" };
  const currency = transactionCurrency(record, options.accountCurrency || "INR");
  const rate = fxRateStatus(options.fxRate, options.today) === "current" ? options.fxRate : null;
  const value = convertAmount(amount, currency, options.reportingCurrency, rate);
  return { value, unavailable: value === null, currency };
}

export function investmentSummary(investments, options = {}) {
  const list = investments || [];
  const converted = list.map(holding => ({ holding, costBasis: convertRecordAmount(holding, holding.costBasis, options), currentValue: convertRecordAmount(holding, holding.currentValue, options), dividends: convertRecordAmount(holding, holding.dividends, options) }));
  const unavailableCurrencies = [...new Set(converted.flatMap(item => [item.costBasis, item.currentValue, item.dividends].filter(value => value.unavailable).map(value => value.currency)))];
  if (unavailableCurrencies.length) return { totalCostBasis: null, totalCurrentValue: null, totalDividends: null, gain: null, gainPct: null, totalReturn: null, totalReturnPct: null, byClass: new Map(), currencyUnavailable: true, unavailableCurrencies };
  const totalCostBasis = sumMoney(converted.map(item => item.costBasis.value));
  const totalCurrentValue = sumMoney(converted.map(item => item.currentValue.value));
  const totalDividends = sumMoney(converted.map(item => item.dividends.value));
  const gain = fromMinor(safeMinor(totalCurrentValue) - safeMinor(totalCostBasis));
  const totalReturn = fromMinor(safeMinor(gain) + safeMinor(totalDividends));
  const byClass = new Map();
  for (const item of converted) {
    const holding = item.holding;
    const assetClass = holding.assetClass || "Other";
    byClass.set(assetClass, fromMinor(safeMinor(byClass.get(assetClass)) + safeMinor(item.currentValue.value)));
  }
  return {
    totalCostBasis,
    totalCurrentValue,
    totalDividends,
    gain,
    gainPct: totalCostBasis > 0 ? gain / totalCostBasis * 100 : 0,
    totalReturn,
    totalReturnPct: totalCostBasis > 0 ? totalReturn / totalCostBasis * 100 : 0,
    byClass,
    currencyUnavailable: false,
    unavailableCurrencies: []
  };
}

export function maturityInfo(instrument, today, dueSoonDays = 30) {
  if (!instrument.maturityDate) return { label: "No maturity date", tone: "slate", days: null };
  const days = Math.round((parseDate(instrument.maturityDate) - parseDate(today)) / 864e5);
  if (instrument.status === "Withdrawn") return { label: "Withdrawn", tone: "slate", days };
  if (days < 0) return { label: `Matured ${Math.abs(days)}d ago`, tone: "rose", days };
  if (days === 0) return { label: "Matures today", tone: "orange", days };
  if (days <= dueSoonDays) return { label: `Matures in ${days}d`, tone: "orange", days };
  return { label: `Matures in ${days}d`, tone: "emerald", days };
}

export function savingsSummary(instruments, today, dueSoonDays = 30, options = {}) {
  const active = (instruments || []).filter(instrument => instrument.status !== "Withdrawn");
  const converted = active.map(instrument => ({ instrument, principal: convertRecordAmount(instrument, instrument.principal, options) }));
  const unavailableCurrencies = [...new Set(converted.filter(item => item.principal.unavailable).map(item => item.principal.currency))];
  if (unavailableCurrencies.length) return { totalPrincipal: null, count: active.length, byInstitution: new Map(), upcoming: [], currencyUnavailable: true, unavailableCurrencies };
  const totalPrincipal = sumMoney(converted.map(item => item.principal.value));
  const byInstitution = new Map();
  for (const item of converted) {
    const instrument = item.instrument;
    const institution = instrument.institution || "Unspecified";
    byInstitution.set(institution, fromMinor(safeMinor(byInstitution.get(institution)) + safeMinor(item.principal.value)));
  }
  const upcoming = active
    .filter(instrument => instrument.maturityDate)
    .map(instrument => ({ ...instrument, maturityInfo: maturityInfo(instrument, today, dueSoonDays) }))
    .filter(instrument => instrument.maturityInfo.days !== null && instrument.maturityInfo.days <= dueSoonDays)
    .sort((a, b) => a.maturityInfo.days - b.maturityInfo.days);
  return { totalPrincipal, count: active.length, byInstitution, upcoming, currencyUnavailable: false, unavailableCurrencies: [] };
}

export function accountSummary(accounts, options = {}) {
  const list = (accounts || []).map(account => ({ account, balance: convertRecordAmount(account, account.balance, options) }));
  const unavailableCurrencies = [...new Set(list.filter(item => item.balance.unavailable).map(item => item.balance.currency))];
  if (unavailableCurrencies.length) return { assets: null, liabilities: null, net: null, currencyUnavailable: true, unavailableCurrencies };
  const assets = sumMoney(list.filter(item => item.account.type === "asset").map(item => item.balance.value));
  const liabilities = sumMoney(list.filter(item => item.account.type === "liability").map(item => item.balance.value));
  return { assets, liabilities, net: fromMinor(safeMinor(assets) - safeMinor(liabilities)), currencyUnavailable: false, unavailableCurrencies: [] };
}

export function combinedNetWorth(settings, today, dueSoonDays = 30) {
  const currencyAware = Boolean(settings.currency);
  const options = { reportingCurrency: settings.currency, fxRate: settings.fxRates?.INR_NZD, accountCurrency: "INR", today };
  const accounts = accountSummary(settings.netWorthAccounts, options);
  const accountIds = new Set((settings.netWorthAccounts || []).filter(account => account.type === "asset").map(account => account.id).filter(Boolean));
  const investments = investmentSummary((settings.investments || []).filter(holding => !holding.linkedAccountId || !accountIds.has(holding.linkedAccountId)), options);
  const savings = savingsSummary(settings.savingsInstruments, today, dueSoonDays, options);
  if (accounts.currencyUnavailable || investments.currencyUnavailable || savings.currencyUnavailable) return { assets: null, liabilities: null, net: null, investmentsValue: null, savingsValue: null, accountAssets: null, ...(currencyAware ? { currencyUnavailable: true, unavailableCurrencies: [...new Set([...accounts.unavailableCurrencies, ...investments.unavailableCurrencies, ...savings.unavailableCurrencies])] } : {}) };
  const assets = fromMinor(safeMinor(accounts.assets) + safeMinor(investments.totalCurrentValue) + safeMinor(savings.totalPrincipal));
  return {
    assets,
    liabilities: accounts.liabilities,
    net: fromMinor(safeMinor(assets) - safeMinor(accounts.liabilities)),
    investmentsValue: investments.totalCurrentValue,
    savingsValue: savings.totalPrincipal,
    accountAssets: accounts.assets,
    ...(currencyAware ? { currencyUnavailable: false, unavailableCurrencies: [] } : {})
  };
}

export function netWorthAttribution(previous = {}, current = {}, flows = {}) {
  const contribution = Number(flows.contributions) || 0;
  const withdrawals = Number(flows.withdrawals) || 0;
  const debtReduction = Math.max(0, (Number(previous.liabilities) || 0) - (Number(current.liabilities) || 0));
  const netChange = (Number(current.netWorth) || 0) - (Number(previous.netWorth) || 0);
  const estimatedReturns = netChange - contribution + withdrawals - debtReduction;
  return { netChange, contributions: contribution, withdrawals, debtReduction, estimatedReturns };
}

export function netWorthAttributionSeries(snapshots = []) {
  const ordered = (snapshots || []).filter(item => item && item.date).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  return ordered.slice(1).map((current, index) => {
    const previous = ordered[index];
    return { date: current.date, ...netWorthAttribution(previous, current, current.flows || {}) };
  });
}

export function concentrationChecks(investments) {
  const active = (investments || []).filter(item => number(item.currentValue) > 0);
  const total = active.reduce((sum, item) => sum + number(item.currentValue), 0);
  if (!total) return { total: 0, checks: [] };
  const largest = [...active].sort((a, b) => number(b.currentValue) - number(a.currentValue))[0];
  const largestShare = number(largest.currentValue) / total * 100;
  const byClass = investmentSummary(active).byClass;
  const largestClass = [...byClass.entries()].sort((a, b) => b[1] - a[1])[0];
  const largestClassShare = largestClass[1] / total * 100;
  const checks = [];
  if (largestShare >= 35) checks.push({ title: "Single-holding concentration", detail: `${largest.name} is ${largestShare.toFixed(0)}% of the portfolio.`, tone: largestShare >= 50 ? "rose" : "amber" });
  if (largestClassShare >= 60) checks.push({ title: "Asset-class concentration", detail: `${largestClass[0]} is ${largestClassShare.toFixed(0)}% of the portfolio.`, tone: largestClassShare >= 75 ? "rose" : "amber" });
  if (active.length < 3) checks.push({ title: "Limited diversification", detail: `The portfolio currently has ${active.length} holding${active.length === 1 ? "" : "s"}.`, tone: "sky" });
  return { total, activeCount: active.length, largestShare, largestClassShare, checks };
}

export function allocationDrift(investments, targetAllocation, assetClasses) {
  const summary = investmentSummary(investments);
  const total = summary.totalCurrentValue;
  return (assetClasses || [])
    .map(assetClass => {
      const value = summary.byClass.get(assetClass) || 0;
      const actual = total > 0 ? value / total * 100 : 0;
      const target = number(targetAllocation?.[assetClass]);
      return { cls: assetClass, value, actual, target, drift: actual - target };
    })
    .filter(row => row.actual > 0 || row.target > 0);
}

