import { normalizeBankTransactions } from "./automation.js";

export function buildBankSyncPlan({ existing = [], incoming = [], source = "bank" } = {}) {
  const known = new Set((existing || []).map(row => row?.externalId || `${row?.date}|${row?.amount}|${row?.merchant}`));
  const normalized = normalizeBankTransactions(incoming, source);
  const additions = normalized.filter(row => !known.has(row.externalId || `${row.date}|${row.amount}|${row.merchant}`));
  return { source, additions, skipped: normalized.length - additions.length, total: normalized.length };
}

export function householdInvitePolicy(role, inviteeRole) {
  if (role !== "owner") return { allowed: false, reason: "Only the household owner can invite members." };
  if (!["editor", "viewer"].includes(inviteeRole)) return { allowed: false, reason: "Choose editor or viewer access." };
  return { allowed: true, role: inviteeRole, expiresInDays: 7 };
}
