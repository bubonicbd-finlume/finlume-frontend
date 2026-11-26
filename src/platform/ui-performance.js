let sequence = 0;

export function startUiMeasure(name) {
  const startedAt = globalThis.performance?.now?.() ?? Date.now();
  return { name: String(name), startedAt, id: ++sequence };
}

export function finishUiMeasure(measure, status = "ok") {
  if (!measure || !Number.isFinite(measure.startedAt)) return null;
  const endedAt = globalThis.performance?.now?.() ?? Date.now();
  const durationMs = Math.max(0, endedAt - measure.startedAt);
  const entryName = `finlume:${measure.name}:${measure.id}`;
  try {
    globalThis.performance?.measure?.(entryName, { start: measure.startedAt, duration: durationMs });
  } catch {}
  try {
    globalThis.window?.dispatchEvent?.(new CustomEvent("finlume:performance", {
      detail: { name: measure.name, durationMs, status },
    }));
  } catch {}
  return durationMs;
}
