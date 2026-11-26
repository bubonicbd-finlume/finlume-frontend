import test from "node:test";
import assert from "node:assert/strict";
import { compareSyncVersions, drainOfflineQueue, resolveSyncConflict } from "../src/platform/offline-sync.js";
import { diffBackupSnapshots, snapshotLabel } from "../src/platform/backup-history.js";
import { privacyAccessEvent, redactSensitiveSettings } from "../src/platform/privacy-center.js";

test("offline sync retries, removes successful work, and reports conflicts", async () => {
  const rows = [{ id: "a" }, { id: "b" }];
  const queue = { list: () => rows.slice(), remove: id => rows.splice(rows.findIndex(row => row.id === id), 1) };
  let attempts = 0;
  const result = await drainOfflineQueue(queue, async operation => { if (operation.id === "a" && attempts++ === 0) throw new Error("offline"); });
  assert.equal(result[0].applied, true);
  assert.equal(rows.length, 0);
  assert.equal(compareSyncVersions("1", "2"), "conflict");
  assert.deepEqual(resolveSyncConflict({ local: [{ id: "a" }], remote: [{ id: "b" }], strategy: "merge" }).value.map(row => row.id).sort(), ["a", "b"]);
});

test("backup diffs and privacy events are safe to display", () => {
  const diff = diffBackupSnapshots({ transactions: [{ id: "a" }], settings: { currency: "INR" } }, { transactions: [{ id: "a" }, { id: "b" }], settings: { currency: "NZD" } });
  assert.equal(diff.find(row => row.collection === "transactions").delta, 1);
  assert.match(snapshotLabel({ id: "s1", createdAt: "2026-11-26T00:00:00Z" }).label, /2026/);
  assert.deepEqual(redactSensitiveSettings({ currency: "INR", token: "hidden" }), { currency: "INR" });
  assert.equal(privacyAccessEvent("export", { token: "hidden", format: "json" }).metadata.token, undefined);
});
