import React from "react";
import { LOCALES, localizedDate, localizedMoney } from "../../platform/locale.js";
import { SUPPORTED_CURRENCIES } from "../../platform/locale.js";
import { fxRateStatus } from "../../platform/currency.js";

export function LocaleSettings({ settings, onSave, busy, Card }) {
  const locale = settings.locale || "en-IN";
  const fx = settings.fxRates?.INR_NZD || {};
  const status = fxRateStatus(fx);
  return React.createElement(Card, { className: "p-5" },
    React.createElement("h3", { className: "text-[14px] font-semibold text-slate-700 mb-2" }, "Language & regional formatting"),
    React.createElement("label", { className: "block text-[12px] text-slate-600" }, "Number and date format",
      React.createElement("select", { value: locale, disabled: busy, onChange: event => onSave({ locale: event.target.value }), className: "block mt-2 h-11 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3" }, LOCALES.map(item => React.createElement("option", { key: item.id, value: item.id }, item.label)))),
    React.createElement("p", { className: "text-[12px] text-slate-500 mt-2" }, `Example: ${localizedMoney(12345.67, settings.currency || "INR", locale)} · ${localizedDate("2026-10-26", locale)}`),
    React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "This changes date and number formatting only. It does not change saved transaction amounts."),
    React.createElement("label", { className: "block text-[12px] text-slate-600 mt-4" }, "Display/reporting currency",
      React.createElement("select", { value: settings.currency || "INR", disabled: busy, onChange: event => onSave({ currency: event.target.value }), className: "block mt-2 h-11 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3" }, SUPPORTED_CURRENCIES.map(code => React.createElement("option", { key: code, value: code }, code)))),
    React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "Transaction reports and saved financial totals convert only with a current dated INR↔NZD rate. Legacy records without a currency field continue to inherit INR."),
    React.createElement("label", { className: "block text-[12px] text-slate-600 mt-4" }, "Manual INR to NZD rate (NZD per ₹1)",
      React.createElement("input", { type: "number", min: "0.000001", step: "any", defaultValue: fx.nzdPerInr || "", placeholder: "Enter a rate", disabled: busy, id: "finlume-inr-nzd-rate", className: "block mt-2 h-10 w-full max-w-sm rounded-lg border border-slate-300 px-3" })),
    React.createElement("label", { className: "block text-[12px] text-slate-600 mt-3" }, "Rate effective date",
      React.createElement("input", { type: "date", defaultValue: fx.effectiveDate || "", disabled: busy, id: "finlume-inr-nzd-date", className: "block mt-2 h-10 w-full max-w-sm rounded-lg border border-slate-300 px-3" })),
    React.createElement("button", { type: "button", disabled: busy, className: "mt-3 h-9 rounded-lg bg-indigo-600 px-3 text-xs font-medium text-white disabled:opacity-50", onClick: () => {
      const rate = Number(document.getElementById("finlume-inr-nzd-rate")?.value);
      const effectiveDate = document.getElementById("finlume-inr-nzd-date")?.value;
      if (Number.isFinite(rate) && rate > 0 && effectiveDate) onSave({ fxRates: { ...(settings.fxRates || {}), INR_NZD: { nzdPerInr: rate, effectiveDate, source: "User input" } } });
    } }, "Save rate"),
    React.createElement("p", { role: "status", className: "text-[11px] text-slate-500 mt-2" }, status === "current" ? `User-entered rate · effective ${fx.effectiveDate} · refresh after 30 days` : status === "stale" ? `Rate is stale (effective ${fx.effectiveDate}). Update it before combining INR and NZD.` : "No manual rate saved. INR and NZD totals remain separate."));
}
