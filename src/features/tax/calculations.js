export function estimatedTax(taxableIncome, slabs, options = {}) {
  let remaining = Math.max(0, Number(taxableIncome) || 0);
  let previousThreshold = 0;
  let tax = 0;
  const breakdown = [];
  for (const slab of slabs || []) {
    const bandTop = slab.upTo === null ? Infinity : Number(slab.upTo);
    const bandSize = Math.max(0, bandTop - previousThreshold);
    const taxedInBand = Math.min(remaining, bandSize);
    if (taxedInBand > 0) {
      const bandTax = taxedInBand * ((Number(slab.rate) || 0) / 100);
      tax += bandTax;
      breakdown.push({ from: previousThreshold, to: slab.upTo, rate: slab.rate, amount: taxedInBand, tax: bandTax });
    }
    remaining -= taxedInBand;
    previousThreshold = bandTop;
    if (remaining <= 0) break;
  }
  const slabTax = tax;
  const rebateLimit = Number(options.rebateLimit) || 0;
  const rebateMax = Number(options.rebateMax) || 0;
  const cessPct = Number(options.cessPct) || 0;
  let rebate = 0;
  let relief = 0;
  const income = Math.max(0, Number(taxableIncome) || 0);
  if (rebateLimit > 0) {
    if (income <= rebateLimit) rebate = Math.min(slabTax, rebateMax);
    else relief = Math.max(0, slabTax - (income - rebateLimit));
  }
  const afterRelief = Math.max(0, slabTax - rebate - relief);
  const cess = afterRelief * cessPct / 100;
  return { tax: afterRelief + cess, slabTax, rebate, relief, cess, cessPct, breakdown };
}

export function capitalGainsSummary(investments = [], transactions = []) {
  const holdings = (investments || []).reduce((summary, holding) => {
    const realized = Number(holding.realizedGain ?? holding.realizedReturn ?? 0) || 0;
    const dividends = Number(holding.dividends || 0) || 0;
    summary.realizedGains += realized;
    summary.dividends += dividends;
    summary.unrealizedGains += (Number(holding.currentValue) || 0) - (Number(holding.costBasis) || 0);
    return summary;
  }, { realizedGains: 0, dividends: 0, unrealizedGains: 0 });
  for (const transaction of transactions || []) {
    if (transaction?.type === "income" && /dividend|capital gain/i.test(`${transaction.category || ""} ${transaction.merchant || ""}`)) holdings.dividends += Number(transaction.amount) || 0;
  }
  return { ...holdings, taxableRealizedIncome: Math.max(0, holdings.realizedGains + holdings.dividends) };
}

export function taxFilingReadiness({ transactions = [], documents = [], capitalGains = {} } = {}) {
  const missing = [];
  if (!transactions.length) missing.push("income and expense records");
  if (!documents.length) missing.push("supporting documents");
  if ((Number(capitalGains.realizedGains) || 0) !== 0 && !capitalGains.costBasisVerified) missing.push("verified investment cost basis");
  return { ready: missing.length === 0, missing, score: Math.max(0, 100 - missing.length * 25) };
}

export const TAX_DOCUMENT_CHECKLIST = Object.freeze([
  { id: "income", label: "Income statements and payslips" },
  { id: "interest", label: "Bank interest certificates" },
  { id: "investments", label: "Broker and investment statements" },
  { id: "deductions", label: "Deduction receipts" },
  { id: "proof", label: "Identity and filing proof" }
]);

export function taxDocumentChecklist(documents = []) {
  const names = (documents || []).map(document => String(document?.filename || document?.name || "").toLowerCase());
  return TAX_DOCUMENT_CHECKLIST.map(item => ({ ...item, complete: names.some(name => name.includes(item.id) || (item.id === "income" && /salary|form.?16|income/.test(name)) || (item.id === "investments" && /broker|portfolio|capital/.test(name))) }));
}

export function buildFilingPack({ transactions = [], documents = [], capitalGains = {}, profile = {} } = {}) {
  const checklist = taxDocumentChecklist(documents);
  return { version: 1, generatedAt: new Date().toISOString(), taxpayer: { name: String(profile.name || ""), taxIdPresent: Boolean(profile.taxIdPresent) }, summary: taxFilingReadiness({ transactions, documents, capitalGains }), checklist, transactionCount: transactions.length, documentCount: documents.length, capitalGains: { realizedGains: Number(capitalGains.realizedGains) || 0, dividends: Number(capitalGains.dividends) || 0 } };
}
