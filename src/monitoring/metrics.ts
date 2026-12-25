export function summarise(ms: number[]) {
  if (!ms.length) return { mean: 0, p95: 0 };
  const sorted = [...ms].sort((a, b) => a - b);
  return { mean: ms.reduce((a, b) => a + b, 0) / ms.length, p95: sorted[Math.ceil(sorted.length * 0.95) - 1] };
}
