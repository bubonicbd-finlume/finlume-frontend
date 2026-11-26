export function diffBackupSnapshots(before = {}, after = {}) {
  const collections = ["transactions", "documents", "settings"];
  return collections.map(collection => {
    const left = before[collection];
    const right = after[collection];
    const leftCount = Array.isArray(left) ? left.length : left && typeof left === "object" ? Object.keys(left).length : 0;
    const rightCount = Array.isArray(right) ? right.length : right && typeof right === "object" ? Object.keys(right).length : 0;
    return { collection, before: leftCount, after: rightCount, delta: rightCount - leftCount, changed: JSON.stringify(left) !== JSON.stringify(right) };
  });
}

export function snapshotLabel(snapshot = {}, index = 0) {
  const date = snapshot.createdAt || snapshot.updatedAt || "";
  return { id: snapshot.id || `snapshot-${index + 1}`, label: date ? new Date(date).toLocaleString() : `Snapshot ${index + 1}`, createdAt: date || null };
}
