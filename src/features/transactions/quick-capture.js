import React, { useState } from "react";
import { parseQuickCapture } from "../planning/automation.js";

export function createQuickCapture({ Button, Card, formatCurrency, todayYMD }) {
  function QuickCapture({ onSave }) {
    const [text, setText] = useState("");
    const [draft, setDraft] = useState(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    function preview(event) {
      event.preventDefault();
      const parsed = parseQuickCapture(text, todayYMD());
      if (parsed.error) { setDraft(null); setError(parsed.error); return; }
      setDraft(parsed); setError("");
    }
    async function save() {
      if (!draft || saving || !onSave) return;
      setSaving(true); setError("");
      try { await onSave(draft); setText(""); setDraft(null); }
      catch (cause) { setError(cause?.message || "The quick entry could not be confirmed. Review Transactions and retry."); }
      finally { setSaving(false); }
    }
    return React.createElement(Card, { className: "p-4" },
      React.createElement("p", { className: "text-[13px] font-semibold text-slate-700" }, "Quick capture"),
      React.createElement("p", { className: "text-[11.5px] text-slate-500 mt-1 mb-2" }, "Type a short entry such as ₹450 dinner at Swiggy. Nothing is saved until you confirm the preview."),
      React.createElement("form", { onSubmit: preview, className: "flex flex-col sm:flex-row gap-2" }, React.createElement("input", { value: text, onChange: event => setText(event.target.value), placeholder: "₹450 dinner at Swiggy", className: "min-h-10 flex-1 rounded-lg border border-slate-300 px-3 text-[12.5px]" }), React.createElement(Button, { type: "submit", variant: "secondary" }, "Preview")),
      draft && React.createElement("div", { className: "mt-3 rounded-lg border border-indigo-100 bg-indigo-50 p-3" }, React.createElement("p", { className: "text-[12.5px] font-semibold text-indigo-800" }, draft.type === "income" ? "Income" : "Expense", " · ", formatCurrency(draft.amount)), React.createElement("p", { className: "text-[12px] text-indigo-700 mt-1" }, draft.merchant, " · ", draft.category), React.createElement(Button, { type: "button", variant: "primary", className: "mt-2", disabled: saving, onClick: save }, saving ? "Saving…" : "Confirm entry")),
      error && React.createElement("p", { role: "alert", className: "text-[12px] text-rose-700 mt-2" }, error)
    );
  }
  return QuickCapture;
}
