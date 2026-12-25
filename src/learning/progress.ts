import type { Progress } from "../storage/database";
export function record(p: Progress, target: string, got: string): Progress {
  const old = p[target] ?? { attempts: 0, correct: 0, last: "" };
  return { ...p, [target]: { attempts: old.attempts + 1, correct: old.correct + (got === target ? 1 : 0), last: new Date().toISOString() } };
}
/** Up to five practised signs with under 70% success, weakest first. */
export const weakest = (p: Progress) =>
  Object.entries(p).map(([name, v]) => ({ name, rate: v.correct / v.attempts }))
    .filter((x) => x.rate < 0.7).sort((a, b) => a.rate - b.rate).slice(0, 5);
