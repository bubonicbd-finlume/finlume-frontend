import React, { useMemo } from "react";
import { goalFundingRecommendations } from "../planning/automation.js";

export function GoalFundingPanel({ Card, Button, formatCurrency, goals = [], monthlySurplus = 0, today, onApply }) {
  const recommendations = useMemo(() => goalFundingRecommendations(goals, monthlySurplus, today), [goals, monthlySurplus, today]);
  if (!recommendations.length) return null;
  const rows = recommendations.map(row => React.createElement("div", { key: row.id, className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-white bg-white/70 px-3 py-2" },
    React.createElement("div", { className: "min-w-0" }, React.createElement("p", { className: "text-[12.5px] font-medium text-slate-700 truncate" }, row.name), React.createElement("p", { className: "text-[11.5px] text-slate-500" }, formatCurrency(row.requiredMonthly), "/mo needed · ", row.monthsRemaining, " months")),
    React.createElement("div", { className: "flex items-center gap-2" }, React.createElement("span", { className: "text-[12px] font-semibold text-indigo-700" }, formatCurrency(row.recommendedMonthly), "/mo"), onApply && React.createElement(Button, { variant: "outline", className: "!h-8 !text-[11.5px]", onClick: () => onApply(row) }, "Apply"))));
  return React.createElement(Card, { className: "p-4 border-indigo-100 bg-indigo-50/30" },
    React.createElement("div", { className: "flex items-start justify-between gap-3" }, React.createElement("div", null, React.createElement("h3", { className: "text-[14px] font-semibold text-slate-700" }, "Recommended goal funding"), React.createElement("p", { className: "text-[12px] text-slate-500 mt-1" }, "Based on due dates and your recent available surplus. Adjust any amount before saving.")), React.createElement("span", { className: "text-[12px] font-semibold text-indigo-700" }, formatCurrency(monthlySurplus), " surplus")),
    React.createElement("div", { className: "mt-3 space-y-2" }, rows));
}
