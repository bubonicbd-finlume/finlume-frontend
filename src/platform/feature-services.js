import * as liabilities from "../features/liabilities/calculations.js";
import * as goals from "../features/goals/calculations.js";
import * as tax from "../features/tax/calculations.js";
import * as dashboard from "../features/dashboard/calculations.js";
import * as budgets from "../features/budgets/calculations.js";
import * as recurring from "../features/recurring/calculations.js";
import * as financialReview from "../features/financial-review/calculations.js";
import * as wealth from "../features/wealth/calculations.js";
import * as transactions from "../features/transactions/calculations.js";
import * as planning from "../features/planning/automation.js";
import * as connectors from "../features/planning/connectors.js";
import * as offlineSync from "./offline-sync.js";
import * as backupHistory from "./backup-history.js";
import * as privacyCenter from "./privacy-center.js";
import * as household from "../features/household/access.js";
import * as scenarios from "../features/scenarios/calculations.js";
import * as commandPalette from "./command-palette.js";
import * as dashboardLayout from "../features/dashboard/layout-editor.js";
import * as wealthAttribution from "../features/wealth/attribution-panel.js";

export function installFeatureServices() {
  window.__FINLUME_FEATURES__ = Object.freeze({ liabilities, goals, tax, dashboard, dashboardLayout, wealthAttribution, budgets, recurring, financialReview, wealth, transactions, planning, connectors, offlineSync, backupHistory, privacyCenter, household, scenarios, commandPalette });
}
