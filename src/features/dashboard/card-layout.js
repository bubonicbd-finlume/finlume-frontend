export function cardWidth(settings, id) {
  return settings?.dashboardCardWidths?.[id] === 2 ? 2 : 1;
}

export function updateCardWidth(settings, id, width) {
  const allowed = new Set(["netWorth", "income", "spending", "savingsRate", "debt", "recurring"]);
  if (!allowed.has(id)) return settings?.dashboardCardWidths || {};
  return { ...(settings?.dashboardCardWidths || {}), [id]: width === 2 ? 2 : 1 };
}

const PANEL_WIDTHS = Object.freeze({ coach: 2, inbox: 1, commitments: 1 });

export function panelWidth(settings, id) {
  const width = settings?.dashboardPanelWidths?.[id];
  return width === 1 || width === 2 ? width : PANEL_WIDTHS[id] || 1;
}

export function updatePanelWidth(settings, id, width) {
  if (!Object.hasOwn(PANEL_WIDTHS, id)) return settings?.dashboardPanelWidths || {};
  return { ...(settings?.dashboardPanelWidths || {}), [id]: width === 1 ? 1 : 2 };
}

export function reorderDashboardCards(settings = {}, draggedId, targetId, mobile = false) {
  const key = mobile ? "dashboardMobileCardOrder" : "dashboardCardOrder";
  const fallback = ["netWorth", "income", "spending", "savingsRate", "debt", "recurring"];
  const order = Array.isArray(settings[key]) ? [...settings[key]] : [...fallback];
  const from = order.indexOf(draggedId), to = order.indexOf(targetId);
  if (from < 0 || to < 0 || from === to) return settings;
  order.splice(from, 1); order.splice(to, 0, draggedId);
  return { ...settings, [key]: order };
}

export const DASHBOARD_PRESETS = Object.freeze({
  overview: { dashboardCardOrder: ["netWorth", "income", "spending", "savingsRate", "debt", "recurring"], dashboardHiddenCards: [] },
  cashFlow: { dashboardCardOrder: ["income", "spending", "recurring", "savingsRate", "netWorth", "debt"], dashboardHiddenCards: [] },
  debtFocus: { dashboardCardOrder: ["debt", "netWorth", "income", "spending", "recurring", "savingsRate"], dashboardHiddenCards: [] }
});

export function applyDashboardPreset(settings = {}, preset = "overview") {
  const chosen = DASHBOARD_PRESETS[preset] || DASHBOARD_PRESETS.overview;
  return { ...settings, dashboardCardOrder: [...chosen.dashboardCardOrder], dashboardHiddenCards: [...chosen.dashboardHiddenCards] };
}

