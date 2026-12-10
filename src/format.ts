/** 275_000 -> "4m 35s"; 35_000 -> "35s"; 3_875_000 -> "1h 4m 35s" */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

/** 842 -> "842"; 15_500 -> "15.5k"; 2_000 -> "2k"; 1_250_000 -> "1.3m" */
export function formatTokens(count: number): string {
  const n = Math.max(0, Math.round(count));
  if (n < 1000) return String(n);
  const k = Math.round(n / 100) / 10;
  if (k < 1000) return `${k}k`;
  return `${Math.round(n / 100_000) / 10}m`;
}
