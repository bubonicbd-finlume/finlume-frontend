export function redactSensitiveSettings(settings = {}) {
  return Object.fromEntries(Object.entries(settings).filter(([key]) => !/password|secret|token|vault|recovery/i.test(key)));
}

export function privacyAccessEvent(action, metadata = {}) {
  return { id: `privacy-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, action, at: new Date().toISOString(), metadata: redactSensitiveSettings(metadata) };
}
