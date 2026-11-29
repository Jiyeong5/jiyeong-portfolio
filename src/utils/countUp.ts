export function easeOutQuart(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 4);
}

export function computeStaggeredProgress(
  elapsedMs: number,
  delayMs: number,
  durationMs: number
): number {
  if (durationMs <= 0) {
    return elapsedMs >= delayMs ? 1 : 0;
  }
  const activeElapsed = elapsedMs - delayMs;
  if (activeElapsed <= 0) return 0;
  if (activeElapsed >= durationMs) return 1;
  return activeElapsed / durationMs;
}

export function formatMetricValue(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return String(Math.round(value));
}

export function computeMetricFrame(
  startValue: number,
  targetValue: number,
  rawProgress: number,
  decimals: number
): string {
  if (rawProgress <= 0) {
    return formatMetricValue(startValue, decimals);
  }
  if (rawProgress >= 1) {
    return formatMetricValue(targetValue, decimals);
  }
  const eased = easeOutQuart(rawProgress);
  const current = startValue + (targetValue - startValue) * eased;
  return formatMetricValue(current, decimals);
}
