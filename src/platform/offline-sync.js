export function compareSyncVersions(localVersion, remoteVersion) {
  if (localVersion === remoteVersion) return "same";
  if (!localVersion) return "remote-only";
  if (!remoteVersion) return "local-only";
  return "conflict";
}

export async function drainOfflineQueue(queue, apply, { maxAttempts = 3 } = {}) {
  const pending = queue?.list?.() || [];
  const results = [];
  for (const operation of pending) {
    let applied = false;
    let error = null;
    for (let attempt = 1; attempt <= maxAttempts && !applied; attempt++) {
      try { await apply(operation); applied = true; }
      catch (cause) { error = cause; }
    }
    if (applied) queue.remove(operation.id);
    results.push({ id: operation.id, applied, attempts: applied ? undefined : maxAttempts, error: error?.message || null });
  }
  return results;
}

export function resolveSyncConflict({ local, remote, strategy = "remote" } = {}) {
  if (strategy === "local") return { winner: "local", value: local };
  if (strategy === "merge" && Array.isArray(local) && Array.isArray(remote)) {
    const byId = new Map([...remote, ...local].filter(row => row?.id).map(row => [row.id, row]));
    return { winner: "merge", value: [...byId.values()] };
  }
  return { winner: "remote", value: remote };
}
