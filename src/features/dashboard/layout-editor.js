import React, { useMemo, useState } from "react";
import { DASHBOARD_PRESETS, applyDashboardPreset, reorderDashboardCards } from "./card-layout.js";

export function createDashboardLayoutEditor({ Card, Button }) {
  return function DashboardLayoutEditor({ settings = {}, onSave }) {
    const [dragged, setDragged] = useState(null);
    const order = useMemo(() => Array.isArray(settings.dashboardCardOrder) ? settings.dashboardCardOrder : ["netWorth", "income", "spending", "savingsRate", "debt", "recurring"], [settings.dashboardCardOrder]);
    const labels = { netWorth: "Net worth", income: "Income", spending: "Spending", savingsRate: "Savings rate", debt: "Debt", recurring: "Recurring" };
    const move = target => { if (!dragged || dragged === target) return; onSave?.(reorderDashboardCards(settings, dragged, target)); setDragged(null); };
    return React.createElement(Card, { className: "p-4" },
      React.createElement("div", { className: "flex items-start justify-between gap-3" }, React.createElement("div", null, React.createElement("h3", { className: "text-[14px] font-semibold text-slate-700" }, "Customize dashboard"), React.createElement("p", { className: "text-[12px] text-slate-500 mt-1" }, "Drag cards to reorder them, or use a preset.")), React.createElement("div", { className: "flex flex-wrap gap-1.5" }, Object.keys(DASHBOARD_PRESETS).map(id => React.createElement(Button, { key: id, variant: "outline", className: "!h-8 !text-[11px]", onClick: () => onSave?.(applyDashboardPreset(settings, id)) }, id === "cashFlow" ? "Cash flow" : id === "debtFocus" ? "Debt focus" : "Overview")))),
      React.createElement("ol", { className: "mt-3 space-y-1.5", "aria-label": "Dashboard card order" }, order.map(id => React.createElement("li", { key: id, draggable: true, onDragStart: () => setDragged(id), onDragOver: event => event.preventDefault(), onDrop: () => move(id), className: "flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12.5px] text-slate-700" }, React.createElement("span", null, labels[id] || id), React.createElement("div", { className: "flex items-center gap-1" }, React.createElement("button", { type: "button", className: "rounded px-1.5 py-1 text-slate-500 hover:bg-slate-100", onClick: () => { const index = order.indexOf(id); if (index > 0) onSave?.(reorderDashboardCards(settings, id, order[index - 1])); }, "aria-label": `Move ${labels[id] || id} up` }, "↑"), React.createElement("button", { type: "button", className: "rounded px-1.5 py-1 text-slate-500 hover:bg-slate-100", onClick: () => { const index = order.indexOf(id); if (index >= 0 && index < order.length - 1) onSave?.(reorderDashboardCards(settings, id, order[index + 1])); }, "aria-label": `Move ${labels[id] || id} down` }, "↓"))))));
  };
}
