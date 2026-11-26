import React, { useEffect, useMemo, useState } from "react";
import { computeCommandActions } from "./global-search.js";

export function createCommandPalette({ Card, Button }) {
  return function CommandPalette({ open = false, onClose, onSelect }) {
    const [query, setQuery] = useState("");
    const actions = useMemo(() => computeCommandActions(query), [query]);
    useEffect(() => {
      if (!open) return undefined;
      const onKey = event => { if (event.key === "Escape") onClose?.(); };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);
    if (!open) return null;
    return React.createElement("div", { role: "dialog", "aria-label": "Command palette", className: "fixed inset-0 z-50 bg-slate-900/20 p-4 flex items-start justify-center" },
      React.createElement(Card, { className: "w-full max-w-lg mt-16 p-3 shadow-xl" },
        React.createElement("div", { className: "flex items-center gap-2" }, React.createElement("input", { autoFocus: true, value: query, onChange: event => setQuery(event.target.value), placeholder: "Search actions…", "aria-label": "Search actions", className: "flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" }), React.createElement(Button, { variant: "ghost", onClick: onClose }, "Close")),
        React.createElement("div", { className: "mt-2 space-y-1", role: "listbox" }, actions.map(action => React.createElement("button", { type: "button", key: action.id, className: "w-full flex items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-slate-50", onClick: () => onSelect?.(action) }, React.createElement("span", { className: "text-sm text-slate-700" }, action.label), React.createElement("kbd", { className: "text-[11px] text-slate-400" }, action.shortcut))))));
  };
}
