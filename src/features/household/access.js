import React from "react";

export const HOUSEHOLD_ROLES = Object.freeze(["owner", "editor", "viewer"]);

export function normalizeHouseholdMembers(members = []) {
  return (members || []).filter(member => member && member.id && HOUSEHOLD_ROLES.includes(member.role)).map(member => ({ id: String(member.id), name: String(member.name || member.email || "Household member"), email: String(member.email || ""), role: member.role, accountScope: member.accountScope === "private" ? "private" : "shared", status: member.status === "pending" ? "pending" : "active" }));
}

export function validateHouseholdInvite({ actorRole, email, role = "viewer", accountScope = "shared" } = {}) {
  if (actorRole !== "owner") return { valid: false, error: "Only the household owner can send invitations." };
  if (!/^\S+@\S+\.\S+$/.test(String(email || "").trim())) return { valid: false, error: "Enter a valid email address." };
  if (!HOUSEHOLD_ROLES.includes(role) || role === "owner") return { valid: false, error: "Invites can only grant editor or viewer access." };
  return { valid: true, invite: { email: String(email).trim().toLowerCase(), role, accountScope: accountScope === "private" ? "private" : "shared", status: "pending" } };
}

export function requiresExpenseApproval(amount, threshold, role = "editor") {
  if (role === "owner") return false;
  const value = Number(amount);
  const limit = Number(threshold);
  return Number.isFinite(value) && Number.isFinite(limit) && limit > 0 && value >= limit;
}

export function createHouseholdAccessPanel({ Card, Button, formatCurrency }) {
  return function HouseholdAccessPanel({ members = [], actorRole = "viewer", approvalThreshold = 0, onInvite }) {
    const rows = normalizeHouseholdMembers(members);
    return React.createElement(Card, { className: "p-5" },
      React.createElement("div", { className: "flex items-start justify-between gap-3" }, React.createElement("div", null, React.createElement("h3", { className: "text-[14px] font-semibold text-slate-700" }, "Household Finance access"), React.createElement("p", { className: "text-[12px] text-slate-500 mt-1" }, "Choose who can view, edit, or approve shared financial activity.")), actorRole === "owner" && React.createElement(Button, { variant: "primary", onClick: onInvite }, "Invite member")),
      React.createElement("div", { className: "mt-3 space-y-2" }, rows.length ? rows.map(member => React.createElement("div", { key: member.id, className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2" }, React.createElement("div", null, React.createElement("p", { className: "text-[12.5px] font-medium text-slate-700" }, member.name), React.createElement("p", { className: "text-[11.5px] text-slate-500" }, member.email, " · ", member.accountScope, " accounts")), React.createElement("span", { className: "rounded-full bg-slate-100 px-2 py-1 text-[11px] text-slate-600" }, member.role, member.status === "pending" ? " · pending" : ""))) : React.createElement("p", { className: "text-[12px] text-slate-500" }, "No household members have been added.")),
      approvalThreshold > 0 && React.createElement("p", { className: "mt-3 text-[11.5px] text-slate-500" }, "Expenses of ", formatCurrency(approvalThreshold), " or more require owner approval for editors and viewers."));
  };
}

export function createHouseholdInviteDialog({ Card, Button }) {
  return function HouseholdInviteDialog({ open = false, actorRole = "viewer", onClose, onInvite }) {
    const [email, setEmail] = React.useState("");
    const [role, setRole] = React.useState("viewer");
    const [accountScope, setAccountScope] = React.useState("shared");
    const [error, setError] = React.useState("");
    if (!open) return null;
    const submit = () => { const result = validateHouseholdInvite({ actorRole, email, role, accountScope }); if (!result.valid) { setError(result.error); return; } setError(""); onInvite?.(result.invite); };
    return React.createElement("div", { role: "dialog", "aria-label": "Invite household member", className: "fixed inset-0 z-50 bg-slate-900/20 p-4 flex items-center justify-center" }, React.createElement(Card, { className: "w-full max-w-md p-5" }, React.createElement("h3", { className: "text-[15px] font-semibold text-slate-700" }, "Invite household member"), React.createElement("p", { className: "text-[12px] text-slate-500 mt-1" }, "Choose their role and which accounts they can see."), React.createElement("label", { className: "block mt-4 text-[12px] text-slate-600" }, "Email", React.createElement("input", { className: "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm", value: email, onChange: event => setEmail(event.target.value), type: "email", autoFocus: true })), React.createElement("div", { className: "grid grid-cols-2 gap-3 mt-3" }, React.createElement("label", { className: "text-[12px] text-slate-600" }, "Role", React.createElement("select", { className: "mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm", value: role, onChange: event => setRole(event.target.value) }, React.createElement("option", { value: "viewer" }, "Viewer"), React.createElement("option", { value: "editor" }, "Editor"))), React.createElement("label", { className: "text-[12px] text-slate-600" }, "Accounts", React.createElement("select", { className: "mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm", value: accountScope, onChange: event => setAccountScope(event.target.value) }, React.createElement("option", { value: "shared" }, "Shared"), React.createElement("option", { value: "private" }, "Private")))), error && React.createElement("p", { role: "alert", className: "mt-3 text-[12px] text-rose-600" }, error), React.createElement("div", { className: "mt-4 flex justify-end gap-2" }, React.createElement(Button, { variant: "ghost", onClick: onClose }, "Cancel"), React.createElement(Button, { variant: "primary", onClick: submit }, "Send invite"))));
  };
}
