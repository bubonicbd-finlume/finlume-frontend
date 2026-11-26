# FinLume roadmap

## Next feature batch: planning, automation and trust

- Added a shared planning service foundation for safe-to-spend budgeting, goal funding recommendations, portfolio allocation drift, bank-transaction normalization, household role checks, and transparent assistant summaries.
- The service is exposed through the existing feature-service registry so dashboard, budget, goals, investments, bank-sync, household, and assistant screens can adopt the same calculations without duplicating business logic.
- Focused tests cover budget caps, due-date allocation, portfolio drift, bank-row normalization, household permissions, and assistant narratives.
- Dashboard now exposes a conservative Safe to spend card with daily allowance, using recorded income/spending, remaining budgets, upcoming commitments, and debt payments.
- Financial Coach now accepts local, transparent questions such as “what can I safely spend?” and answers from the current saved context.
- Added a quick-capture parser foundation for concise entries such as “₹450 dinner at Swiggy”; it leaves uncertain categories as Needs review.
- Portfolio risk checks now support target-allocation drift recommendations alongside concentration warnings.
- Financial Coach goal actions now include a starting monthly contribution recommendation based on recent surplus and due dates.
- Added offline queue draining with retry limits and conflict strategies, backup snapshot diffs, and privacy-center redaction/access-event helpers.
- Exposed those trust workflows through the shared feature-service registry for future Settings, restore, and reconnect UI integration.
- Added a reusable Quick Capture transaction component that previews parsed entries and requires explicit confirmed saving.
- Scenario Workspace now offers reusable presets for income loss, salary changes, relocation costs, debt acceleration, and goal acceleration.
- Tax workspace now summarizes realized gains, dividends, unrealized gains, and filing-readiness gaps alongside the estimator.
- Added a reusable Goal Funding panel component that presents due-date-based monthly recommendations and supports applying a recommendation to a goal.
- Added recurring auto-post scanning for due, active, not-yet-posted occurrences, preserving the existing confirmed-save and idempotent occurrence IDs.
- Added net-worth attribution calculations separating contributions, withdrawals, debt reduction, and estimated returns.
- Added Household Finance access primitives for owner/editor/viewer roles, shared/private account scope, validated invitations, and large-expense approval thresholds.
- Added command actions and shortcut resolution for navigation and quick creation, plus dashboard reorder/preset helpers for drag-and-drop and saved layouts.

## Current work: Action Inbox

- Added a read-only dashboard inbox for transaction categorisation, Dates to Remember, scheduled recurring items, and budget warnings, with direct screen links and recorded versus projected labels.
- Import attempts that fail or close with parsed rows now remain flagged for the browser session; Split recurring reminders are read separately with loading, retry and failed-read states. Live populated, mobile and keyboard checks in the isolated test account remain required.
- Subsequent requested phases remain: financial timeline, data health centre, scenario workspace, and the navigation, dashboard, and accessibility review.

## Categorization rule preview phase

- Implemented bounded previews for quick and advanced rule drafts, explicit category choice, and position-based editing or removal of duplicate saved entries.
- Automated validation passed 272 tests and the production build. Isolated-account checks of populated rules, failed cloud saves, keyboard controls, and narrow screens remain open.
- Next: Data Health Centre and Scenario Workspace.

## Financial Timeline phase

- Added month and agenda views with saved Dates to Remember, recurring payments, loan due days, income assumptions, and goal plans. All events remain read-only and link to existing detail screens.
- Automated validation passed 275 tests and the production build. Live populated-data, responsive, and keyboard checks remain open.
- Next: Scenario Workspace and the navigation and accessibility review.

## Data Health Centre phase

- Added a fresh, retryable cloud check and read-only findings for duplicate candidates, malformed or incomplete records, saved backup date, and current-session import and save problems.
- No automatic repair or cleanup is offered. Cross-session ambiguous writes and stored backup files still need manual or authorized server-side review.
- Automated validation passed 277 tests and the production build. Next: navigation, dashboard clarity, and accessibility checks.

## Scenario Workspace phase

- Added two local, side-by-side scenarios alongside the current forecast, using the existing cash-flow, loan payoff and goal contribution calculations.
- Export includes only validated aggregate result fields and assumption numbers. Tests confirm private names and identifiers are excluded.
- Automated validation passed 278 tests and the production build. Next: navigation, dashboard hierarchy, responsive and accessibility review.

The roadmap deliberately separates foundation work from feature work so each release can be tested against real Supabase data before the next one begins.

## Completed

- Dedicated Liabilities hub with overview, loan management, what-if analysis, payoff strategy and history.
- Loan end dates, required-payment calculations, lender/notes fields, warnings, filtering and sorting.
- Financial Review area with monthly checklist, reconciliation and 30/60/90-day cash-flow forecast.
- Vite migration with GitHub, Supabase and Netlify deployment support.
- Version-locked dependencies, lazy document tools, production security headers and asset caching.
- Modular startup platform with environment validation, a single Supabase client, branded loading/error recovery and broader source checks.
- Data reliability and recovery: integrity-sealed backups, restore previews, exact and likely-duplicate detection, document restoration, automatic pre-replace safety backups, and visible cloud-save status.
- Dashboard command centre with configurable summary cards, a 30-day payment view, maturity and budget warnings, transaction-review prompts, and direct links to the relevant tools.
- Budget and recurring-money planning with income envelopes, three rollover choices, stronger recurring-pattern scoring, future due-date prediction, subscription review and unusual-charge alerts.
- Goal contribution schedules, portfolio concentration checks, and tax-preparation summaries with financial-year CSV export.
- Progressive code-separation foundation: budget, dashboard, Financial Review, liability, recurring-payment, transaction, wealth, goal and tax calculations moved into independent feature modules with automated tests and narrower chart imports.
- Liabilities page, payoff strategy panel and history chart extracted from the legacy UI and loaded when Liabilities opens. The existing loading and error boundary now handle page loading and failed chunks. The service worker no longer returns HTML for a missing JavaScript chunk.
- Budgets current-month view, history, tabs and monthly money-plan card extracted from the legacy UI and loaded when Budgets opens. Existing budget calculations, save actions and rollover compatibility are reused unchanged.
- Recurring and Subscriptions page, suggestion cards and transaction-link dialog extracted from the legacy UI and loaded when the page opens. Detection and audit calculations remain shared with the existing feature services and compatibility code.
- Financial Review page extracted from the legacy UI and loaded when opened. Its checklist, reconciliation and forecast views keep using the existing feature calculations and save callbacks.
- Wealth overview extracted from the legacy UI and loaded when opened. Net worth, asset breakdown, liabilities summary and embedded goals keep their existing calculations and navigation.
- Investments page, asset-account manager, mutual-fund link dialog, portfolio growth chart and risk panel extracted from the legacy UI and loaded together. Holdings, savings and allocation calculations remain in their existing feature service.
- Goals page extracted for the planner destination and embedded Wealth view, together with its purchase advisor, checklist, close-out dialog and what-if dialog. Existing goal contribution and purchase analysis calculations stay shared.
- Reports page and its tax estimator, filing-preparation summary, charts and range/scenario controls extracted from the legacy UI and loaded when Reports opens. Existing report and tax calculations, saved settings, CSV export and callbacks remain shared.
- Insights page, spending explorer, year review, anomaly cards and drill-down modal extracted from the legacy UI and loaded when Insights opens. Analysis helpers and saved anomaly dismissals retain their existing behavior.
- Transactions list page, detail dialog and split dialog extracted from the legacy UI and loaded when Transactions opens. Filters, sorting, selection, tags, export, saved rules and editing callbacks retain their existing behavior.
- Statement-import dialog extracted into the Transactions feature and loaded only when opened. Account selection, CSV and PDF parsing, review, duplicate checks and import callbacks remain shared with the existing application.
- Dashboard and command-centre panels extracted from the legacy UI and loaded when Dashboard opens. Existing financial, net-worth, budget and recurring calculations and navigation callbacks remain shared.
- Settings page extracted from the legacy UI and loaded when Settings opens. Existing profile, appearance, category, account, backup and vault controls remain wired to their shared components and save callbacks.
- Backup and restore panel moved into the Settings feature. Integrity inspection, duplicate review, safety-backup-before-replace, cloud-save status and restore callbacks retain their existing behavior.
- Document-vault panel moved into the Settings feature. Existing encryption, unlock, recovery-code and re-encryption callbacks remain unchanged.
- Account deletion confirmation and password-change controls moved into the Settings feature. Existing authentication client calls and destructive-action safeguards remain unchanged.
- Dates to Remember page, list rows and add, pay and delete dialogs moved into a lazy-loaded feature module. Existing recurrence calculations, stored rules and transaction callbacks remain shared.
- Notes page, cards, editor and dialogs moved into a lazy-loaded feature module. The existing Supabase and offline-draft store remains in the shell, preserving note records and sync behavior.
- Documents page and viewer moved into a lazy-loaded feature module. Upload validation, vault encryption and document persistence remain connected to the existing helpers and callbacks.
- Administration page moved into a lazy-loaded feature module while its existing panels, access gate, data queries and administrative actions retain their shared callbacks.
- Administration import, hard-refresh and account-deletion dialogs moved into the same lazy-loaded feature. Their existing server calls and confirmation steps remain unchanged.
- Administration overview, audit and health panels moved into the lazy-loaded feature. Existing metrics and read-only checks retain their shared data calls.
- Administration scanner panel moved into the lazy-loaded feature. Existing scanner settings, access controls, user lists and audit calls remain wired to the same services.
- Split administration overview, users, failed-submissions and announcement tabs moved into the Administration feature, together with their wrapper. Existing moderation and announcement service calls remain shared.
- About page and its support dialog moved into a lazy-loaded feature module without changing the page copy or visual layout.
- Settings-only categorisation rules, category keywords, subcategories and setting rows moved into the Settings feature. The shared rule and toggle controls used elsewhere remain in the startup shell.
- Service-worker asset responses now reject HTML fallback pages at JavaScript and other asset URLs, including previously cached fallbacks. Automated tests cover missing chunks and valid offline cached chunks.
- All 17 lazy page loading states now use one shared accessible component while keeping their existing page labels and appearance.
- Administration-only Supabase calls and its CSV download helper now load with Administration instead of the startup shell. Their RPC names, arguments, defaults and error behavior are covered by focused tests.
- Transaction, tax-preparation and Administration CSV downloads now share a formula-text guard that quotes cells and prefixes formula-like text with a tab. Numeric amounts and stored records remain unchanged, with tests for leading whitespace, full-width formula characters and quoted fields. The tab remains in the CSV data for downstream imports.
- A read-only security and release review checked frontend configuration, import and upload boundaries, authentication, links, Netlify headers and service-worker caching. It identified a receipt-scanner OCR script/CSP mismatch and missing CSV/XLSX statement file-size limits. Server-side Supabase access rules and live browser behavior remain unverified.
- Receipt scanning now loads its version-locked OCR library on demand, with the worker, WebAssembly core and English data served from the app's own origin. The old external script is removed. Build hooks prepare and verify the local assets, and both Content Security Policies permit WebAssembly compilation. Scanner access and saved data flows remain unchanged; signed-in browser verification is still pending.
- Statement imports now reject files larger than 10 MB at selection, before CSV/Excel parsing or PDF processing. The picker states the limit, and tests cover the exact boundary and over-limit files for all supported formats. Existing mapping, review and saved-data behavior remain unchanged.
- Split receipt scanning now lives in a feature module loaded when the scanner opens. Capture, OCR handoff, parsing, verification, item allocation and review keep the existing flow; the Split access check and expense-saving call remain shared. A loading dialog appears while the scanner UI opens. A signed-in browser scan remains pending.
- The Split group expenses card, rows, add chooser, and CSV/Excel import dialog now load as a feature when a group is opened. Existing expense operations, edit locks, manual expense dialog, scanner access, guest rows, and import mapping keep their shared callbacks and data shape. The manual expense dialog remains available to quick add outside the group card.
- Local browser startup and public account flows were verified: the app loads from a localhost-only Vite server without console warnings/errors, sign-in reaches the welcome screen, account creation and password recovery screens render, and the legal dialog switches tabs and closes with Escape while restoring focus. The sign-in screen had no horizontal overflow at 320, 375, 390, 768, 1024 and 1440 px. No financial records were changed.
- The manual Split expense dialog and split-method controls now load only when opened from a group or quick add. Existing payer, guest, split-validation and save callbacks remain shared, while the legacy implementation is removed. A focused render test covers add and edit entry screens.
- The Split group overview now loads in the existing expenses feature bundle when a group opens, with an accessible loading card. Its balance, settlement, category, contribution and budget behavior retain their existing callbacks and saved-data shape. A focused render test covers its initial loading state.
- The Split quick-add group chooser now loads in the existing expense-dialog feature bundle when opened. Its group/member/guest lookup and manual expense handoff retain their existing callbacks. A focused render test covers the chooser's loading screen.
- Split balances, settlement recording and preview, UPI link helpers, and settlement PDF export now load in one feature module when a group opens. Existing real-member and guest settlement calls, local UPI ID storage, delete controls, and PDF behavior retain their callbacks and data shape. Focused tests cover loading, preview, settlement form and UPI link formatting.
- Split recurring rules, editor, rows, due-date advancement and Supabase calls now load in one feature module when a group opens. Rules still only remind until someone logs an expense. Stored field names, edit/pause/delete calls and logging callbacks are retained; focused tests cover entry screens, due dates and service mapping.
- Split group list and detail screens, group creation/rename, member and guest controls, and activity now load together when the Groups tab opens. Existing group and guest service calls and the nested lazy cards remain connected; focused render tests cover loading and detail entry points.
- The Split overview dashboard and its cross-group aggregation now load when the Overview tab opens. Its balances, monthly expenses, settlements, category breakdown and activity keep the existing service calls and data shape; focused tests cover the loading screen and isolated totals.
- Split navigation, top bar, notifications, quick add, announcements and profile-name editor now load as the Split shell only after entering Split. The tab modules remain independently loaded, and focused tests cover navigation, account actions and the shared name setting.
- Shared Split group, member, expense, balance and settlement services now live in a feature service module. RPC arguments, older expense RPC fallback and balance mapping have isolated tests; stored fields and screen callbacks are unchanged.
- Split group budget saves, budget removal and archive/restore now wait for cloud confirmation and surface failed writes without showing a false success. The stored settings format and group preferences are unchanged.
- Split budget and archived-group reads now surface failed requests instead of treating them as empty records. The budget card waits for its first confirmed value and offers Retry when loading fails.
- Split guest row, expense, settlement, claim and migration services now live beside the other Split data calls. Tests cover guest balance effects and preserving a guest expense if migration to a real-member expense fails. Existing guest IDs and stored fields remain unchanged.
- Guest linking now reports a failed claim write rather than showing a false success. The retry message notes that the preceding group invitation may already have happened.
- Failed guest expense reads now stop removal and migration before modifying history. Split expense and balance cards show a retryable error instead of silently treating the records as empty.
- Guest settlement reads now report failures; migration fetches expense and settlement lists before its first write. A failed settlement read leaves guest history untouched.
- Guest roster and claim reads now distinguish empty results from failed requests. The group detail offers Retry without clearing its member loading state, and quick add keeps its existing error path.
- Guest-history migration now counts failed settlement updates and tells the group when past settlement records could not be moved. Existing settlement fields and successful updates are unchanged.
- Guest linking now migrates history when the named account is already a group member, including on retry after a partial failure. Its completion message distinguishes failed expense and settlement moves from history that still involves other guests.
- Split recurring reminders now show a retryable load error when the cloud list fails, instead of presenting the empty-reminders prompt. Stored rules and successful reads retain their format.
- Split recurring pause and removal now wait for confirmed writes before changing the visible reminder list. Failed writes retain the current state and a removal can be retried in its open dialog.
- After a Split recurring expense is saved, a failed due-date update leaves an “Advance reminder” retry that does not post the expense again.
- The recurring retry now survives a reload through a browser marker scoped to account and group, storing only the rule ID and original due date. It is cleared when the saved rule advances or changes. Browser storage can be cleared or unavailable; a server-side atomic action would be needed for a complete cross-device guarantee.
- A failed guest account-link attempt now keeps the email in the open form. Successful links still close the form and clear the draft.
- Split group summaries now label unavailable member previews and archived totals, with a shared Retry notice when secondary reads fail. The activity card no longer shows “Nothing has happened yet” after a failed read.
- Split toast messages now wrap on mobile and expose a polite status announcement; longer messages stay visible for six seconds instead of being clipped after 2.8 seconds.
- Split overview now refuses to calculate totals from partial group reads. Balance, expense and settlement requests run together for each group; any failed read displays Retry instead of a zero-valued dashboard.
- Split balance cards now wait for confirmed balance, expense, settlement and guest reads. A failed read presents Retry without showing zero totals or settlement actions.
- Split guest settlement recording and deletion now await cloud confirmation. Failed deletes leave the confirmation open, so the action can be retried without a false success message.
- Split guest expense deletion now waits for the cloud write and reports a failure without claiming the expense was removed. The confirmation remains open for retry.
- The group-level Split overview now requires confirmed balance, expense and settlement reads. A failed read displays Retry instead of partial totals or a perpetual loading card.
- Real-member Split expense deletion now checks the RPC's affirmative result in single, bulk and redo paths, so a rejected operation is reported instead of being treated as completed.
- Partial Split bulk deletions now report the confirmed number removed, refresh the view, keep remaining items selected and retain Undo for the completed subset.
- Partial Split bulk recategorization now tracks only confirmed edits, refreshes after a failed write, keeps unfinished rows selected and retains Undo for the changed subset. Rows already in the chosen category are skipped.
- Split CSV/Excel import now retains a partial-result preview, marks confirmed rows as Imported, retries only failed rows and blocks closing while saves are in progress. A lost server response can still make a write outcome ambiguous without server idempotency.
- Startup session recovery now offers Try again after a rejected Supabase session check, without converting that failure into a signed-out result.
- Split group creation now distinguishes a created group from a failed optional icon write, and a missing group ID is treated as a failed creation.
- Finance save status now requires a confirmed update of exactly one `ledgerly_data` row for the signed-in account, preventing zero-row updates from appearing saved.
- Erase-all Finance data now waits for every write and reports partial failure without clearing the screen as though the erase completed. Notes clear locally only after their cloud delete succeeds. A server transaction would be needed for a fully atomic erase.
- Split CSV/Excel import now checks the 10 MB file limit before loading the optional parser and shows the limit beside the picker.
- Local Vite file watching now excludes generated packages and work helpers after ZIP creation interrupted an active browser session.
- Restored the Finance announcement banner missed by the Split shell extraction; a signed-in Chrome check now reaches the Finance dashboard rather than a blank background.
- Unexpected application-level render failures now present an accessible reload action instead of an empty screen.
- A signed-in Chrome smoke check with the supplied isolated test account opened the main Finance pages, Split Overview and Groups, Liabilities What-if, and the statement-import file-selection step. Their empty states rendered without a blank screen. The file picker showed the 10 MB limit, and the test account had no Administration navigation item. No files were imported and no records were changed.
- The local release helper now creates and validates a staged package before it archives the current latest ZIP, and uses a PowerShell 5.1-compatible relative-path calculation. A failed build leaves the previous latest package available.
- Finance statement import now waits for a confirmed cloud transaction save before showing its summary. It refreshes the account on a failed response, recognizes a commit whose response was lost, and rechecks cloud rows on retry. The dialog holds the preview and prevents closing during a save. Existing transaction fields and duplicate rules are preserved.
- Service-worker upgrades now retain one previous FinLume cache for already-open pages, serve a valid cached fingerprinted chunk when the server returns HTML or a missing-asset error, and leave unrelated origin caches alone. The current shell remains the offline fallback. Authenticated Supabase responses are outside the worker's fetch scope.
- Creating an account during Finance statement import now waits for a confirmed settings update before file selection. On a failed response it rereads cloud settings and either recognizes the completed account or leaves the form open to retry. Existing account types and unrelated settings remain intact.
- The shared display-name save now checks for one confirmed profile row before Finance shows Saved or Split closes its editor. A failed Split profile read presents Retry rather than silently falling back to a missing profile.
- Finance profile loading now shows a Retry notice on a failed read, while a genuinely missing profile still uses the existing fallback name. This avoids treating a network error as proof that a profile-dependent navigation item is absent.

## Next releases

An isolated Chrome Test profile saved a labelled ₹12.34 Groceries expense. After reload, the dashboard showed one expense and ₹12.34 spending. The Add Entry form's expense category default was corrected from Income to Needs review, and switching type now selects a matching category. The sample remains for later editing, delete, and populated mobile checks.

The populated entry responded to search, empty search, and amount filters; Details and Split opened. Split saving now waits for a fresh cloud read and confirmed write, recognizes a completed split after a lost response, keeps an unconfirmed split retryable, and refuses to overwrite a changed original. Live split save, error injection, and cross-device races remain to be checked.

The isolated expense was split successfully and both child entries survived refresh. Transaction Details edits now wait for cloud confirmation, reconcile a lost response, and block a changed original. A note was saved on one child. Name-rule creation similarly waits for a confirmed settings write and no longer defaults an uncategorized expense to Income. Failed writes and post-edit reload remain browser checks.

Transactions table category edits now wait for a confirmed cloud write, show a pending state on the row, and report a rejected change without changing the category. The existing keyword-rule suggestion remains available after a confirmed change. Inline tag changes and multi-tab whole-array races still need work.

Inline tag removal now waits for transaction confirmation, and the tag editor waits for both the transaction and account tag list to be confirmed before closing. A partial failure retains the draft so retry can finish account tag registration without duplicating tags. Whole-array cross-device races and live partial-failure checks remain.

Dates to Remember pay/received now waits for a confirmed linked transaction and settings update. The linked entry has a stable occurrence ID so a retry can recognize a saved transaction; the payment dialog holds its submitted details for retry after a partial failure. Undo confirms transaction removal and settings before changing the displayed status. Automated checks pass, while live partial-failure and narrow-layout checks remain. The separate cloud fields are not atomic, and cross-device whole-array races remain.

The welcome screen now records that the signed-in account entered Finance, so a refresh goes straight to the dashboard. Signing out still clears the flag for a fresh welcome at the next sign-in. Confirm this in the isolated Chrome account.

Dates to Remember add, edit, delete, and restore now require a confirmed cloud settings save. A retry reuses the prepared rule IDs and deletion timestamp; a fresh read rejects a date list changed elsewhere before the write. Automated validation passes. Isolated live failure, mobile layout, and concurrent-device checks remain, and true simultaneous whole-field writes need server-side version control.

The shared entry form now exposes a saving state and failed-write message. Manual budget add, edit, and delete use fresh cloud reads and confirmed settings writes, keeping the form open and its prepared ID available for retry. Budget planning, recurring suggestions, and other shared settings changes still need targeted confirmation work. Live failure and cross-device checks remain; whole-field settings writes still need server-side version protection.

The monthly money plan's expected-income save now waits for a confirmed cloud settings write. A failed save leaves the draft open, a lost response is checked against the cloud value, and an intervening change blocks a stale write. Recurring suggestions and other settings paths still need targeted confirmation work; live browser and cross-device checks remain.

Manual recurring-payment and subscription add, edit, and delete now wait for confirmed cloud settings writes. The shared form holds a failed change and retries with the same prepared entry ID. Suggestion Keep/Ignore, transaction linking, audit dismissal, and other settings paths still need confirmation work. Isolated live failure and cross-device checks remain.

Recurring suggestion Keep and Ignore now require a confirmed settings write. Keep combines its entry, dismissal, and optional name rule in one settings-field update, and retries reuse the generated IDs. A failed action stays visible with its error. Transaction linking and audit dismissal still need confirmation work; isolated live failure and cross-device checks remain.

Recurring transaction linking and unlinking now use the confirmed recurring-entry settings path. The chooser remains open after a failed link, and a failed unlink shows an error without claiming success. Audit dismissal and notification tracking remain to review; isolated live failure and cross-device checks remain.

Recurring audit dismissal now waits for a confirmed settings write. Subscription alerts are tracked only after successful notification calls and a confirmed flag save; failures show Retry and preserve a pending flag update for the current page session. A reload between notification creation and flag confirmation can still cause a repeated alert without server idempotency. Isolated live failure and cross-device checks remain.

The confirmed settings writes for Dates, manual budgets, recurring entries, and suggestions now share one field-scoped implementation. Feature-specific messages and allowlisted fields remain intact. The consolidation passed automated validation; server-side version checks and live concurrent-device verification remain pending.

Goal add, edit, and delete now use that confirmed settings path in both the Goals page and embedded Wealth view. The shared form remains open after failure and retries with its prepared goal ID. Populated browser, mobile, and cross-device checks remain pending.

The Documents reliability phase now confirms cloud upload, deletion, Undo restoration, and vault re-encryption before reporting success. It rereads cloud documents after an ambiguous write and keeps failed bulk deletion retryable. Automated coverage checks confirmed, lost-response, failed, and uncertain writes. Live populated-document checks remain pending; whole-array writes still need server-side concurrency protection under separate authorization.

Vault setup now saves and confirms its configuration before encrypting existing documents. A failed conversion leaves the saved configuration and a visible recovery code available, with an Encrypt remaining files action after unlock. Recovery-code regeneration and vault disable now confirm their settings writes. Test with isolated existing documents, failed writes, reload, and mobile layouts before release; the two cloud fields are still updated in separate operations.

Document rows now separate the labelled selection checkbox from the labelled preview button. A focused render test checks this structure. Verify keyboard focus and screen reader announcements in a populated browser session.

The backup restore panel now has a working document callback and confirmed cloud writes for transactions, documents, settings, and restore timestamps. It retains completed-step progress after a partial failure, deduplicates merge retries, and checks encrypted documents against vault configuration before writing. Download date metadata also waits for a confirmed save. Test complete and interrupted restore flows with isolated data; separate cloud fields remain non-atomic.

The service worker now excludes authorized requests and private/no-store/no-cache responses from its cache, including offline fallback reads. Its cache version is v6 and keeps v5 for existing pages. The static fetch scope remains same-origin shell and assets. A real older-page upgrade and offline/online browser check remain pending.

Backup preview now checks document IDs, required display fields, data URLs, encrypted payload shape, and duplicates. Malformed documents disable document restore; unreadable transactions block Replace while leaving valid transaction merge available. Isolated browser checks of corrupt and cancelled restores remain pending.

Manual Finance entry now waits for a confirmed transaction write before closing. It keeps one entry ID across retries, checks cloud data after a lost response, and refuses to treat a same-ID record with different details as success. Other transaction edit, delete, bulk, date-linked, and settings writes still need isolated reliability work and browser checks.

Single and bulk Finance transaction deletion now use a fresh cloud read and confirmed write. The bulk dialog stays open on failure, and Undo is offered only for confirmed removals. Undo restoration also checks its write. Date-linked unpay still updates its settings separately from the transaction delete, so that two-field workflow needs further confirmation and isolated testing.

Release scan: packaged source names exclude local environment files, credentials, build output, helpers, and old outputs; a source pattern scan found no service-role or private-key markers. Netlify has asset, shell, service-worker, and manifest cache headers, but lacks a global content-type/referrer header. Review that change with an actual deployment and check Administration authorization on the server under separate authorization before declaring release-ready.


Continue isolated signed-in browser checks with populated test data for transaction editing, CSV/XLSX/PDF import confirmation and duplicate handling, budgets, recurring items, group expenses, receipt scanning, and saved-data recovery. Check mobile widths, keyboard operation, offline/online transitions, and an actual service-worker upgrade with an older page open. The test account's empty-data navigation has been checked; the in-app browser still times out on the local address, while Chrome reaches the user's local server. Whole-array Finance writes can still race across tabs or devices; a server-side atomic or version-checked operation needs separately authorized work. Inspect remaining shared UI sections in the legacy application for safe boundaries one feature at a time. Server-side Supabase access rules require a separately authorized review. Optional bank-data integrations require a defined security and consent model.

Dates to Remember now guards its page against malformed saved date entries, reports the affected count, and preserves those records during valid date edits. The payment override helper also leaves malformed sibling entries untouched. This addresses a reproducible page-render failure path; the screenshot account has not been inspected, so a live Chrome recheck is still needed. `npm.cmd run validate` passed 222 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy stayed 307.67 / 96.18 KB. Other populated, mobile, and cross-device checks remain pending.

The Important Dates shortcut and reminder scan now use the same guarded date-record view as Dates to Remember. Malformed siblings and invalid override values no longer break date expansion; automatic cleanup preserves malformed deleted records and leaves stored data unchanged. `npm.cmd run validate` passed 224 tests, production build, and six OCR asset checks. Main entry remained 26.63 / 10.19 KB raw/gzip; legacy increased from 307.67 / 96.18 KB to 308.10 / 96.32 KB. The screenshot account still needs a live browser recheck; populated, mobile, and concurrent-device verification remains pending.

The suggested “Always categorize” action now confirms the category-keyword settings write, then applies the rule to matching Needs review expenses from a fresh transaction read. A failed second step keeps the prompt and shows Retry; repeating it does not duplicate the keyword, and a lost transaction response is checked against cloud data. `npm.cmd run validate` passed 228 tests, production build, and six OCR asset checks. Main entry remained 26.63 / 10.19 KB raw/gzip; legacy increased from 308.10 / 96.32 KB to 309.92 / 96.77 KB. Settings and transactions are still separate cloud writes and need server-side atomicity for cross-device guarantees; isolated browser checks remain pending.

Settings data-maintenance actions for imported income, rule reapplication, and raw-narration display now read current cloud transactions, wait for a confirmed write, and show a retryable error instead of an early success count. Lost responses are checked against the changed rows. `npm.cmd run validate` passed 231 tests, production build, and six OCR asset checks. Main entry remained 26.63 / 10.19 KB raw/gzip; legacy increased from 309.92 / 96.77 KB to 310.95 / 96.97 KB, and the lazy Settings page grew from 56.00 / 15.65 KB to 56.60 / 15.87 KB. Whole-array writes still need server-side version protection; live populated checks remain pending.

The remaining optimistic Finance transaction callback and unused immediate-commit import branch were removed. Transactions now receives only its confirmed edit callback, and all callers of the import preparation helper use its prepared result for confirmed writes. Stored transaction fields and visible controls are unchanged. `npm.cmd run validate` passed 231 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy decreased from 310.95 / 96.97 KB to 310.34 / 96.87 KB, while the lazy Settings page stayed 56.60 / 15.87 KB. Live populated and cross-device checks remain pending.

Quick category keywords and subcategories in Settings now use field-scoped, fresh-read confirmed cloud writes. Add drafts remain in place after a failed save, remove actions keep the existing item visible, and the controls show an error for retry. Existing categories, stored maps, and advanced when/then rule behavior remain unchanged. `npm.cmd run validate` passed 233 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy changed from 310.34 / 96.87 KB to 310.89 / 96.95 KB, and the lazy Settings page changed from 56.60 / 15.87 KB to 57.48 / 16.01 KB. Advanced when/then rules and other general settings actions still use earlier save paths; live populated and cross-device checks remain pending.

Advanced when/then categorization rules now use the confirmed settings-field path for add, edit, toggle, and delete. Failed form writes keep the dialog and its draft open; row actions report an error, and a retry of a new rule keeps its prepared ID. `npm.cmd run validate` passed 234 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy stayed near 310.90 / 96.95 KB, and the lazy Settings page changed from 57.48 / 16.01 KB to 58.21 / 16.17 KB. Shared Name Rules and broader general settings remain on earlier save paths; live populated and cross-device checks remain pending.

The shared Name & keyword rules manager now uses confirmed settings writes in both Settings and the Transactions rules dialog. A failed add keeps its keyword draft and prepared ID; a failed remove leaves the existing rule visible with a retryable error. Stored name-rule fields and matching behavior are unchanged. `npm.cmd run validate` passed 235 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy increased from 310.90 / 96.95 KB to 311.40 / 97.10 KB, and the lazy Settings page stayed near 58.22 / 16.18 KB. General appearance and other settings controls still use earlier save paths; live populated and cross-device checks remain pending.


### Cloud-confirmed backup downloads

Backup download, the pre-replace safety backup, and the account-deletion backup now read transactions, documents, and settings from the cloud before preparing a file. A failed or malformed read stops the download and leaves restore and deletion flows retryable. Stored records and backup format are unchanged. `npm.cmd run validate` passed 238 tests, production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 311.40 / 97.10 KB to 312.04 / 97.27 KB; lazy Settings grew from 58.22 / 16.18 KB to 58.29 / 16.20 KB. Populated browser backup/restore checks and cross-device write protection remain pending.

### Confirmed core Settings lists

Categories, tags, accounts, payment methods, and income sources now use fresh cloud reads and confirmed settings writes. Their add and remove controls wait for confirmation, show a retryable error on failure, and keep an unsaved add draft. The backup reader also refuses incomplete cloud rows. Stored list formats and the existing Settings layout remain unchanged. `npm.cmd run validate` passed 240 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 312.04 / 97.27 KB to 313.15 / 97.46 KB; lazy Settings grew from 58.29 / 16.20 KB to 58.46 / 16.23 KB. Other appearance and preference controls still use the earlier optimistic save path, and populated/mobile/cross-device browser checks remain pending.

### Confirmed appearance preferences

Theme, text size, liquid glass, contrast, motion, link underlines, tap targets, focus outlines, colour-safe charts, and balance privacy now wait for a fresh-read cloud confirmation. The previous selection remains visible on failure with an error and retry path; multi-field glass mode changes are confirmed together. The shared settings helper now handles false values correctly. Stored fields and the visual design are unchanged. `npm.cmd run validate` passed 241 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.18 KB raw/gzip; legacy grew from 313.15 / 97.46 KB to 313.81 / 97.62 KB; lazy Settings grew from 58.46 / 16.23 KB to 59.04 / 16.39 KB. Other general preferences, populated/mobile browser checks, and server-side concurrent-write protection remain pending.

### Confirmed general Settings controls

Currency, raw narration display, essential/discretionary category flags, ignored recurring-suggestion reset, and subscription creep threshold now wait for a fresh-read cloud confirmation. Failures keep the saved value and show an error; the threshold keeps a typing draft and saves on blur or Enter. The shared confirmation helper handles false and zero baselines. Existing settings keys and appearance are preserved. `npm.cmd run validate` passed 242 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 313.81 / 97.62 KB to 314.40 / 97.74 KB; lazy Settings grew from 59.04 / 16.39 KB to 59.94 / 16.55 KB. Other feature-level saves, populated/mobile browser checks, and server-side concurrent-write protection remain pending.

### Dates account-filter recovery

Dates to Remember now guards the saved account-choice list before rendering its filter and edit form. If that list is malformed, the page shows no account choices instead of crashing; the stored value is not rewritten. This closes another possible render failure path, but the screenshot account could not be inspected, so the exact cause remains unconfirmed. `npm.cmd run validate` passed 243 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy stayed 314.40 / 97.74 KB; lazy Dates grew from 19.53 / 6.07 KB to 19.59 / 6.08 KB. A live isolated-account recheck and populated/mobile/cross-device checks remain pending.

### Clear partial date-payment recovery

Dates to Remember now explains when a linked transaction step succeeded but the date-status step could not be confirmed. Payment and Undo still use the existing stable transaction ID and confirmed cloud helpers, so retrying the same action remains safe. A failed transaction step leaves the date status untouched. No saved fields or visible controls changed. `npm.cmd run validate` passed 246 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 314.40 / 97.74 KB to 314.94 / 97.86 KB; lazy Dates grew from 19.59 / 6.08 KB to 19.61 / 6.10 KB. The two cloud fields remain non-atomic; a server-side operation would be needed for cross-device guarantees. The screenshot account and populated/mobile browser workflows remain unverified.

### Date payment with malformed saved siblings

The confirmed date-payment helper now skips malformed sibling entries when locating a valid rule and preserves them during the settings write. An unsupported top-level dates value stops before a write. Linked-transaction category selection also falls back to Needs review if saved categories are malformed. Existing date and transaction IDs, stored records, and layout are preserved. `npm.cmd run validate` passed 249 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 314.94 / 97.86 KB to 315.19 / 97.93 KB; lazy Dates stayed 19.61 / 6.10 KB. The screenshot account still needs a live check, and cross-device date/transaction atomicity remains server-side work.

### Safe date-rule identity

Dates to Remember now hides saved entries with missing or duplicate IDs, including an otherwise valid entry that conflicts with a malformed sibling. These entries remain stored and are counted in the page warning. Payment confirmation refuses duplicate IDs before writing, preventing one action from changing multiple dates. Older numeric IDs remain supported. `npm.cmd run validate` passed 252 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.18 KB raw/gzip; legacy grew from 315.19 / 97.93 KB to 315.61 / 98.07 KB; lazy Dates stayed 19.61 / 6.10 KB. The screenshot account still requires a live check; populated/mobile workflows and cross-device atomicity remain pending.

### Visible unsupported date recurrence

Dates to Remember now counts saved rules with unsupported recurrence values or invalid end dates as entries it cannot show, instead of silently yielding no occurrences. Those records remain untouched. Supported one-time, monthly, quarterly, and annual rules keep their existing behavior. `npm.cmd run validate` passed 253 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 315.61 / 98.07 KB to 315.76 / 98.15 KB; lazy Dates stayed 19.61 / 6.10 KB. The screenshot account and populated/mobile browser workflows remain unverified; server-side date/transaction atomicity remains separate work.

### Confirmed deleted-date cleanup

Automatic removal of deleted dates older than the retention window now uses a fresh-read confirmed settings write. A failed or uncertain result raises a visible message with a reload retry path instead of changing the local date list optimistically. Malformed and recently deleted siblings remain untouched. `npm.cmd run validate` passed 255 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 315.76 / 98.15 KB to 316.02 / 98.26 KB; lazy Dates stayed 19.61 / 6.10 KB. Date notification flags still follow their earlier save path, while populated/mobile browser checks and server-side concurrent-write protection remain pending.

### Confirmed date-reminder tracking

Date reminders now hold successfully created notification keys in memory until a fresh-read cloud settings write confirms their tracking flags. Failed flag saves retry after 30 seconds without recreating those notifications during the current session; lost save responses are checked against cloud data. Malformed saved tracking flags stop notification creation and are not overwritten. `npm.cmd run validate` passed 259 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 316.02 / 98.26 KB to 317.69 / 98.66 KB. A reload between notification creation and flag confirmation can still repeat an alert without server idempotency. Populated/mobile browser and cross-device checks remain pending.

### Confirmed Notes reminder tracking

Notes reminders now use the shared confirmed notification-flag helper. Successfully created notifications stay pending in memory until their flags are confirmed, and the existing one-minute reminder check retries failed flag saves without recreating those notifications during the session. Malformed tracking data stops new notifications instead of being overwritten, and malformed note rows are skipped. `npm.cmd run validate` passed 259 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 317.69 / 98.66 KB to 318.47 / 98.82 KB. A reload before flag confirmation can still repeat an alert without server idempotency; populated/mobile and cross-device checks remain pending.

### Honest notification states

The notification bell now distinguishes a failed cloud read from an empty list, keeps previously loaded items visible, and offers Retry. Mark-one and Mark-all actions update the screen only after the cloud confirms the write; failures leave unread items available to retry. Notification data calls moved into a small shared service with focused tests. `npm.cmd run validate` passed 261 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy grew from 318.47 / 98.82 KB to 319.38 / 99.06 KB. Browser interaction and cross-device checks remain pending.

### Search with incomplete saved records

The header search now skips incomplete transaction, document, and investment rows instead of crashing while a query is typed. Valid matches remain searchable; saved rows are not changed. `npm.cmd run validate` passed 263 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy changed from 319.38 / 99.06 KB to 319.74 / 99.18 KB. Populated/mobile browser checks, the screenshot account's exact Dates error, and server-side concurrent-write protection remain pending.

### Admin and Dates render recovery; organized categorization settings

Admin now ignores malformed profile rows and invalid signup timestamps when preparing usage charts, so those saved values cannot crash the page. Dates to Remember now keeps rules with non-text display fields out of the actionable list and normalizes invalid paid dates before display; affected saved rules remain untouched and visible in the invalid-entry count. Settings now groups name/keyword rules, saved category keywords, and advanced when/then rules under Automatic categorization, with rule refresh beside them. The existing rule stores and matching priority remain unchanged. `npm.cmd run validate` passed 265 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy changed from 319.74 / 99.18 KB to 319.89 / 99.21 KB. The computer-use helper could not verify Chrome's URL, so the signed-in Admin and Dates screens could not be rechecked live; their exact account-specific failures remain unconfirmed.
### Live Admin and Dates page-loader repair

The signed-in localhost Chrome session reproduced both page crashes. Dates failed before rendering because its lazy loader referenced undefined Edit and Undo icons; those unused dependencies were removed. Admin failed because its lazy loader referenced an undefined User icon; it now receives an existing icon. The Admin Users view also referenced Users without binding it from page dependencies, which is now fixed. The live account then rendered Dates with its saved reminders and Admin Overview, Users, Usage & Growth, Feedback, Split & Scanner, Announcements, and Audit & Health without a page error. No saved data or server settings changed. `npm.cmd run validate` passed 265 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 KB raw and changed from 10.19 to 10.18 KB gzip; legacy changed from 319.89 / 99.21 KB to 319.88 / 99.20 KB raw/gzip. Admin write actions and Dates payment or editing actions were not exercised in the live account.
### Lazy page dependency audit

The normal source check now inspects dependency objects passed into page factories and fails if a shorthand name is not bound by the application shell. This guards against the undefined icon references that previously prevented Admin and Dates from opening. The check covered 27 factories with no missing names. No app behavior or saved data changed. `npm.cmd run validate` passed 265 tests, the production build, and six OCR asset checks. Main entry stayed 26.63 / 10.18 KB raw/gzip; legacy stayed 319.88 / 99.20 KB. This static check does not prove every page interaction or server operation; populated workflows and mobile checks remain pending.
### One keyword-rule control in Settings

Settings now shows saved name rules and older category keywords in one list with one Add rule control. New rules use the existing nameRules field; older categoryKeywords entries remain in their original field and can still be removed. No records were migrated, and the import matching order is unchanged. Advanced when/then rules remain alongside this list because they can also apply tags. A render test checks both saved rule sources and the single entry control. `npm.cmd run validate` passed 265 tests, the production build, six OCR asset checks, and the 27-factory dependency audit. Main entry changed from 26.63 / 10.18 KB to 26.63 / 10.19 KB raw/gzip; legacy changed from 319.88 / 99.20 KB to 319.86 / 99.20 KB; lazy Settings grew from 59.94 / 16.55 KB to 61.38 / 17.34 KB. Chrome's narrow-window navigation prevented a live Settings visual check, so that and rule-save interaction remain unverified.

### Explicit category choice for text rules

The signed-in Chrome Settings page now renders the combined saved rule list. New rules require an explicit category choice, preventing a name or keyword from silently being assigned Income. Long rule names and category labels now truncate within the available row width. Saved rules, their order, and their stored fields remain unchanged. `npm.cmd run validate` passed 265 tests, the production build, the 27-factory dependency audit, and six OCR asset checks. Main entry stayed 26.63 / 10.19 KB raw/gzip; legacy stayed 319.86 KB raw and changed from 99.20 to 99.21 KB gzip; lazy Settings changed from 61.38 / 17.34 KB to 61.52 / 17.39 KB. The current Chrome account is personal, so rule-save interactions were not exercised; isolated test-account workflows, mobile widths, and cross-device checks remain open.

### Preserve duplicate saved rules on removal

The combined Settings rule list now targets one saved position when removing a name or older keyword rule. This preserves a second identical entry, a duplicate ID, and malformed siblings instead of deleting every matching value. A focused test covers duplicate name and keyword entries. `npm.cmd run validate` passed 266 tests, the production build, the 27-factory dependency audit, and six OCR asset checks. Main entry changed from 26.63 / 10.19 KB to 26.63 / 10.18 KB raw/gzip; legacy remained 319.86 / 99.21 KB; lazy Settings changed from 61.52 / 17.39 KB to 61.55 / 17.41 KB. No live rule write was made in the personal account. The next priority is isolated-account workflow testing and mobile coverage.

### Target one advanced rule at a time

Advanced categorization rule edit, toggle, and delete actions now target the selected saved entry, so duplicate IDs do not change multiple rules. An unsupported saved rules container is displayed safely and cannot be overwritten by a rule action. Existing rule records and order remain untouched. `npm.cmd run validate` passed 267 tests, the production build, the 27-factory dependency audit, and six OCR asset checks. Main entry changed from 26.63 / 10.18 KB to 26.63 / 10.19 KB raw/gzip; legacy stayed 319.86 / 99.21 KB; lazy Settings changed from 61.55 / 17.41 KB to 61.73 / 17.45 KB. Browser writes and mobile widths await the isolated test account; server-side access and concurrent-write checks remain separately scoped.

### Malformed advanced-rule recovery

Advanced categorization rules now render a placeholder for a malformed saved entry while retaining valid siblings. Rule actions stop before a cloud write if any saved entry is malformed, so a later edit cannot silently overwrite the damaged data. The original array remains untouched. `npm.cmd run validate` passed 267 tests, the production build, the 27-factory dependency audit, and six OCR asset checks. Main entry changed from 26.63 / 10.19 KB to 26.63 / 10.18 KB raw/gzip; legacy changed from 319.86 / 99.21 KB to 319.86 / 99.20 KB; lazy Settings changed from 61.73 / 17.45 KB to 61.98 / 17.53 KB. Browser save workflows await the isolated test account.

### October 2026 local development phases

Completed Action Inbox, Categorization Rule Preview, Financial Timeline, Data Health Centre, Scenario Workspace, and grouped Finance navigation. The Action Inbox shows saved Needs review transactions, due dates, recurring commitments, budget warnings, Split status, and session import failures with links to the relevant pages. Rule Preview shows a bounded sample of affected transactions and priority conflicts before a confirmed settings save. Timeline separates recorded transactions from scheduled and estimated items. Data Health performs a fresh read-only cloud scan and reports duplicate candidates, malformed records, backup status, and current-session failures without automatic repair. Scenario Workspace keeps two assumption sets in memory, reuses existing forecasts, and exports an aggregate-only JSON comparison. Finance pages are grouped into Overview, Activity, Planning, and Account; mobile navigation has four primary destinations and an accessible More dialog. Dashboard labels distinguish recorded values from projections.

Final `npm.cmd run validate` passed 279 tests, the production build, the 27-factory lazy dependency check, and six OCR asset checks. The main entry is 26.68 / 10.21 KB raw/gzip; the legacy shell is 326.49 / 101.41 KB. Signed-in read-only Chrome checks covered Dashboard, Timeline, Data Health, and Scenarios; responsive views were inspected at 320, 375, 390, 768, and 1024 pixels. Browser history navigation followed the active page. Live rule writes, a complete WCAG 2.2 AA audit, cross-device behavior, and populated-account edge cases remain unverified. No Supabase schema, authentication, production data, GitHub, or Netlify changes were made.

### October 2026 dashboard and Settings refinements

Current position now appears before Action Inbox on Dashboard. Each Inbox item has a clearly labelled, reversible close control that hides it only for the current Dashboard visit; Show hidden items restores the list, and no saved transaction, reminder, or rule is changed. Financial Timeline is grouped under Planning. Data Health is reached from the Settings page, with a return link; it is removed from the main navigation. Saved name and keyword rules show eight rows initially with search, category filtering, and Show more, while editing and matching order stay intact.

`npm.cmd run validate` passed 280 tests, the production build, lazy dependency checks, and six OCR asset checks. These refinements were checked through source and render tests; the previous signed-in browser session was unavailable for a fresh visual pass, so the new layout and controls await live browser review. No cloud data, schema, auth, GitHub, or Netlify changes were made.

### Data Health review previews

Every Data Health finding now includes an expandable preview with the affected saved location, a proposed review step, and what remains untouched. Duplicate candidates list each saved position and ID so users can compare source records before making any separate, confirmed change in Transactions. Incomplete collections and settings point to checked backups. No automatic cleanup or cloud write was added. `npm.cmd run validate` passed 280 tests, the production build, lazy dependency checks, and six OCR assets. Browser control stopped because it could not verify Chrome's current URL, so live visual and isolated-account interaction checks remain unverified.

### Version-checked cloud saves and accessibility refinements

Finance field updates now compare the row's existing `updated_at` value before writing. A stale tab or device receives a conflict instead of replacing the newer whole-field value; a new row uses a null-version check. The app reads and tracks the confirmed version and refreshes optimistic Settings after a rejected save. Focused tests cover null versions, confirmed version return, and two devices attempting to save from the same version. Data Health review previews and the newest Dashboard/Settings controls now have explicit status announcements and larger touch targets. `npm.cmd run validate` passed 283 tests, the production build, lazy dependency checks, and six OCR asset checks.

The version check uses the existing Supabase column; no schema, RLS, function, or auth change was made. Live two-device conflict tests, interrupted network writes, and a complete WCAG 2.2 AA audit remain unverified: Computer Use stopped because it could not determine Chrome's current URL with enough confidence to enforce policy. Source and render tests cannot establish visual contrast, focus return, responsive overflow, or server access rules.

### October 2026 reliability follow-up

Implemented local account-scoped one-day Inbox snooze, one-row atomic date-payment and transaction updates, direct Data Health transaction review links, import row reconciliation, broader offline-shell tests, and extraction of shared icons and the optional parser service from the legacy source. The test account confirmed that snooze survives a reload and can be restored. Settings and Data Health navigation, 320/375/390/768/1024-pixel render modes, and rule-dialog Escape/focus return were checked. The linked-date transaction uses settings from the same fresh cloud read; PDF import reconciliation includes invalid candidate rows. The Supabase RLS review found Split membership/deactivation issues and profile policies worth hardening; targeted grants block current direct role changes. See `SECURITY-REVIEW-2026-10-23.md` and the review-only `SECURITY-MIGRATION-DRAFT.sql`. No server change was applied. Two-device conflicts, full overflow/accessibility audit, and authorized server remediation remain open. `npm.cmd run validate` passed 292 tests, 30 lazy-page checks, the production build, and six OCR assets. Main entry stayed 26.68 / 10.21 KB raw/gzip; legacy changed from 330.60 / 102.67 KB to 328.53 / 102.42 KB.

The isolated test account confirmed a ₹1 linked date payment and its matching transaction. A synthetic CSV import reconciled two rows as one saved, zero duplicate, and one invalid skipped. After Chrome reload, both expenses and the paid date persisted. The user requested that the paid date and both synthetic expenses remain for review. The `auth.users` trigger creates a default user profile, and targeted grants allow only profile-name updates; the group immutables trigger protects creator and currency. The remaining server work needs a staged access test and explicit authorization under the original request. Two-device conflicts, a full responsive overflow check, and complete WCAG 2.2 AA verification remain open.

`SECURITY-STAGING-CHECKS.md` sets out the staged access matrix and release gate. Apply the review-only draft only after confirming staging definitions and receiving explicit authorization; deploy to production only after staging passes and a separate production authorization.

### Latest local accessibility follow-up

Phone-width checks verified Dashboard order, Inbox controls, Settings navigation, and the narrow header at 320 and 390 pixels. Finance page changes now reset scroll position; the header menu and search controls have accessible names. Long saved name and keyword rules wrap to keep actions reachable on phones. A complete WCAG 2.2 AA audit and server access matrix still need separate verification.

### Planning workbench foundations

Added reusable command-palette UI with keyboard-dismiss behavior and action filtering; richer scenario event modeling for job loss, relocation, one-time expenses, and currency shocks; tax document checklist and filing-pack export helpers; and net-worth attribution series calculations. These are registered in the feature service registry and covered by focused tests. The existing compressed page shells still need final visible wiring for the command palette, Goal Funding panel, household access panel, quick capture, and investment drift panel. Bank sync remains intentionally excluded.

`npm run check`, `npm test` (421 tests), and `npm run build` passed, including OCR asset verification.

Tax preparation now visibly includes a document checklist beside the filing-readiness score. It marks supported income, interest, investment, deduction, and proof documents from the saved vault without changing records. Source checks and tax calculation tests pass.

Recurring automation now exposes stable occurrence idempotency keys and a retry-safe auto-post plan, so a queued occurrence is not scheduled twice across retries or devices. Source checks and recurring-post tests pass.

Dashboard customization now has a reusable layout editor with overview, cash-flow, and debt-focus presets plus drag-and-drop and keyboard-friendly up/down reorder controls. It is registered for shell integration and covered by focused tests.

Household Finance now has a reusable invite dialog with owner-only validation, editor/viewer roles, and shared/private account scope selection. Invalid email or role choices stay in the dialog with an accessible error; no invite is sent until the user confirms. Source checks and household tests pass.

Net-worth history now has a reusable attribution panel that presents dated changes as contributions, withdrawals, debt reduction, and estimated returns, with an empty-state prompt when fewer than two snapshots exist. It is registered for Wealth integration and covered by page tests.
